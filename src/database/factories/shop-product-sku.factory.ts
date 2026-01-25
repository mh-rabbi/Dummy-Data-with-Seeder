import { setSeederFactory } from 'typeorm-extension';
import { ShopProductSKU } from '../../entities/shop-product-sku.entity';

export default setSeederFactory(ShopProductSKU, (faker) => {
    const sku = new ShopProductSKU();
    sku.sku = faker.string.alphanumeric(10).toUpperCase();
    sku.price = parseFloat(faker.commerce.price({ min: 10, max: 1000 }));
    sku.quantity = faker.number.int({ min: 1, max: 500 });
    sku.imageUrl = `https://loremflickr.com/640/480/pill,pack?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    sku.isActive = true;
    sku.isDefault = false;
    sku.creatorName = 'System Seeder';
    return sku;
});
