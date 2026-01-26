import { setSeederFactory } from 'typeorm-extension';
import { ShopProductSKU } from '../../entities/shop-product-sku.entity';

export default setSeederFactory(ShopProductSKU, (faker) => {
    const sku = new ShopProductSKU();
    sku.shopProductId = faker.number.int({ min: 1, max: 10000 });
    sku.sku = 'SKU-' + faker.string.alphanumeric(8).toUpperCase();
    sku.description = faker.lorem.sentence();
    sku.imagePath = `images/sku/${faker.string.alphanumeric(10)}.jpg`;
    sku.imageUrl = faker.image.url();
    sku.quantity = faker.number.int({ min: 0, max: 1000 });
    sku.price = parseFloat(faker.commerce.price({ min: 10, max: 5000 }));
    sku.discountPrice = parseFloat(faker.commerce.price({ min: 5, max: 4500 }));
    sku.discountPercentage = faker.number.int({ min: 0, max: 50 });
    sku.isDefault = faker.datatype.boolean();
    sku.isActive = faker.datatype.boolean();
    sku.weight = parseFloat(faker.number.float({ min: 0.1, max: 100, fractionDigits: 2 }).toFixed(2));
    sku.height = parseFloat(faker.number.float({ min: 1, max: 50, fractionDigits: 2 }).toFixed(2));
    sku.width = parseFloat(faker.number.float({ min: 1, max: 50, fractionDigits: 2 }).toFixed(2));
    sku.length = parseFloat(faker.number.float({ min: 1, max: 50, fractionDigits: 2 }).toFixed(2));
    sku.creatorType = 'System Seeder';
    sku.updatorType = 'System Seeder';
    sku.creatorName = faker.person.fullName();
    sku.updaterName = faker.person.fullName();
    return sku;
});
