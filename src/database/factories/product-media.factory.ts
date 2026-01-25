import { setSeederFactory } from 'typeorm-extension';
import { ProductMedia } from '../../entities/product-media.entity';

export default setSeederFactory(ProductMedia, (faker) => {
    const pm = new ProductMedia();
    pm.mediaUrl = `https://loremflickr.com/640/480/medicine?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    pm.mediaPath = 'internal/path';
    pm.mediaType = 'image';
    pm.isMain = false;
    pm.creatorName = 'System Seeder';
    return pm;
});
