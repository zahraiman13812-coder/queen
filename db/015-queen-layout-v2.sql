-- Queen storefront v2. This data update runs once and never deletes products or orders.
BEGIN;
DO $queen_v2$
DECLARE
  old_content jsonb;
  new_categories jsonb;
  retained_hidden jsonb;
  old_categories jsonb;
  hidden_legacy jsonb;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('diba-catalog-categories'));
  IF NOT EXISTS (SELECT 1 FROM shop_documents WHERE key='queen_layout_v2') THEN
    SELECT value INTO old_content FROM shop_documents WHERE key='content';
    IF old_content IS NOT NULL AND jsonb_typeof(old_content)='object' THEN
      INSERT INTO shop_documents(key,value) VALUES ('queen_layout_v2_previous_content',old_content)
        ON CONFLICT(key) DO NOTHING;
    END IF;

    old_categories := CASE WHEN jsonb_typeof(old_content->'categoryItems')='array' THEN old_content->'categoryItems' ELSE '[]'::jsonb END;
    -- Preserve the catalog and its order. Keep inactive legacy products in their hidden category
    -- until the owner deliberately reassigns them. Existing combined boot products remain in boots.
    UPDATE shop_documents d SET value=(
      SELECT COALESCE(jsonb_agg(
        CASE WHEN EXISTS (SELECT 1 FROM jsonb_array_elements(old_categories) AS e(existing) WHERE existing->>'id'=item->>'cat' AND existing->'active'='false'::jsonb) THEN item
          WHEN item->>'cat' IN ('shoulder-bags','crossbody-bags','backpacks','wallets') AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(old_categories) AS e(existing) WHERE existing->>'id'='handbags' AND existing->'active'='false'::jsonb)
          THEN jsonb_set(item,'{cat}','"handbags"'::jsonb)
          WHEN item->>'cat'='flats' AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(old_categories) AS e(existing) WHERE existing->>'id'='heels' AND existing->'active'='false'::jsonb) THEN jsonb_set(item,'{cat}','"heels"'::jsonb)
          ELSE item END ORDER BY ordinal),'[]'::jsonb)
      FROM jsonb_array_elements(d.value) WITH ORDINALITY AS products(item,ordinal)
    ),updated_at=now() WHERE d.key='catalog' AND jsonb_typeof(d.value)='array';

    IF old_content IS NOT NULL AND jsonb_typeof(old_content)='object' THEN
      -- Keep previously selected category images for the surviving IDs.
      SELECT jsonb_agg(jsonb_set(CASE WHEN old_image IS NOT NULL THEN jsonb_set(category,'{image}',old_image) ELSE category END,'{active}',COALESCE(old_active,'true'::jsonb)) ORDER BY ordinal)
        INTO new_categories
        FROM jsonb_array_elements($categories$[{"id":"handbags","name":"کیف","image":"/images/categories/handbags.webp","active":true},{"id":"heels","name":"کفش","image":"/images/categories/heels.webp","active":true},{"id":"sneakers","name":"کتونی","image":"/images/categories/sneakers.webp","active":true},{"id":"boots","name":"بوت","image":"/images/categories/boots.webp","active":true},{"id":"ankle-boots","name":"نیم بوت","image":"/images/categories/ankle-boots.webp","active":true},{"id":"vans","name":"ونس","image":"/images/categories/vans.webp","active":true},{"id":"sandals","name":"صندل","image":"/images/categories/sandals.webp","active":true}]$categories$::jsonb) WITH ORDINALITY AS c(category,ordinal)
        LEFT JOIN LATERAL (
          SELECT CASE WHEN jsonb_typeof(existing->'image')='string' AND existing->>'image'<>'' THEN existing->'image' ELSE NULL END AS old_image,
                 CASE WHEN existing->'active'='false'::jsonb THEN 'false'::jsonb ELSE 'true'::jsonb END AS old_active
          FROM jsonb_array_elements(old_categories) AS e(existing)
          WHERE existing->>'id'=category->>'id'
          LIMIT 1
        ) images ON true;
      SELECT COALESCE(jsonb_agg(existing),'[]'::jsonb) INTO hidden_legacy
        FROM jsonb_array_elements(old_categories) AS e(existing)
        WHERE existing->'active'='false'::jsonb AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(new_categories) AS c(category) WHERE category->>'id'=existing->>'id');
      SELECT COALESCE(jsonb_agg(section ORDER BY ordinal),'[]'::jsonb) INTO retained_hidden
        FROM jsonb_array_elements(CASE WHEN jsonb_typeof(old_content->'hiddenSections')='array' THEN old_content->'hiddenSections' ELSE '[]'::jsonb END) WITH ORDINALITY AS h(section,ordinal)
        WHERE section IN ('"special"'::jsonb,'"arrivals"'::jsonb);
      UPDATE shop_documents SET value=old_content||jsonb_build_object(
        'categoryItems',new_categories||hidden_legacy,
        'banners',$banners$[{"id":"hero-clothing","title":"کالکشن جدید کویین","desktopImage":"/images/banners/hero-clothing-accessories.webp","mobileImage":"/images/banners/hero-clothing-accessories.webp","href":"/shop","enabled":true},{"id":"hero-style","title":"کیف‌های خاص زنانه","desktopImage":"/images/banners/hero-your-style.webp","mobileImage":"/images/banners/hero-your-style.webp","href":"/category/handbags","enabled":true},{"id":"hero-chic","title":"کفش‌های شیک و لوکس","desktopImage":"/images/banners/hero-always-chic.webp","mobileImage":"/images/banners/hero-always-chic.webp","href":"/category/heels","enabled":true}]$banners$::jsonb,
        'arrivalPromoBanners','[]'::jsonb,
        'hiddenSections',retained_hidden
      ),updated_at=now() WHERE key='content';
    END IF;
    INSERT INTO shop_documents(key,value) VALUES ('queen_layout_v2','true'::jsonb);
  END IF;
END;
$queen_v2$;
COMMIT;
