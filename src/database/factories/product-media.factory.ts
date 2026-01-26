import { setSeederFactory } from 'typeorm-extension';
import { ProductMedia } from '../../entities/product-media.entity';

export default setSeederFactory(ProductMedia, (faker) => {
    const pm = new ProductMedia();
    pm.productId = faker.number.int({ min: 1, max: 10000 });
    pm.mediaPath = `media/products/${faker.string.alphanumeric(10)}.jpg`;
    pm.mediaUrl = faker.image.url();
    pm.mediaType = faker.helpers.arrayElement(['image', 'video']);
    pm.isMain = faker.datatype.boolean();
    pm.externalMediaUrl = faker.internet.url();
    return pm;
});
