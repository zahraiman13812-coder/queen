import images from './static-images.generated.json';
import {isImagePath} from './media-path';
const packaged=new Set<string>(images);
export const fallbackImage='/images/queen-logo.png';
export function availableImage(value:unknown):value is string{
 return isImagePath(value)&&(value.startsWith('/api/media/')||packaged.has(value));
}
