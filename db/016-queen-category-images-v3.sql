-- One-time update of category images only. Preserve custom settings, visibility and legacy rows.
BEGIN;
DO $queen_v3$
DECLARE
  old_content jsonb;
  updated_categories jsonb;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('diba-catalog-categories'));
  IF NOT EXISTS (SELECT 1 FROM shop_documents WHERE key='queen_category_images_v3') THEN
    SELECT value INTO old_content FROM shop_documents WHERE key='content' FOR UPDATE;
    IF jsonb_typeof(old_content)='object' AND jsonb_typeof(old_content->'categoryItems')='array' THEN
      INSERT INTO shop_documents(key,value) VALUES ('queen_category_images_v3_previous_content',old_content)
        ON CONFLICT(key) DO NOTHING;
      SELECT COALESCE(jsonb_agg(
        CASE WHEN replacement.image IS NOT NULL THEN jsonb_set(item,'{image}',to_jsonb(replacement.image))
             ELSE item END ORDER BY ordinal),'[]'::jsonb)
        INTO updated_categories
      FROM jsonb_array_elements(old_content->'categoryItems') WITH ORDINALITY AS c(item,ordinal)
      LEFT JOIN (VALUES
          ('handbags','/images/categories/queen-v3-handbags.webp'),
          ('heels','/images/categories/queen-v3-heels.webp'),
          ('sneakers','/images/categories/queen-v3-sneakers.webp'),
          ('boots','/images/categories/queen-v3-boots.webp'),
          ('ankle-boots','/images/categories/queen-v3-ankle-boots.webp'),
          ('vans','/images/categories/queen-v3-vans.webp'),
          ('sandals','/images/categories/queen-v3-sandals.webp')
      ) AS replacement(id,image) ON item->>'id'=replacement.id;
      UPDATE shop_documents SET value=jsonb_set(old_content,'{categoryItems}',updated_categories),updated_at=now()
        WHERE key='content';
    END IF;
    INSERT INTO shop_documents(key,value) VALUES ('queen_category_images_v3','true'::jsonb);
  END IF;
END;
$queen_v3$;
COMMIT;
