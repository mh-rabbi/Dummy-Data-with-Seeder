import { setSeederFactory } from 'typeorm-extension';
import { ShopProduct } from '../../entities/shop-product.entity';

export default setSeederFactory(ShopProduct, (faker) => {
    const sp = new ShopProduct();
    sp.shopId = faker.number.int({ min: 1, max: 1000 });
    sp.productId = faker.number.int({ min: 1, max: 10000 });
    sp.status = faker.helpers.arrayElement(['active', 'inactive', 'pending']);
    sp.isActive = faker.datatype.boolean();
    sp.isFeatured = faker.datatype.boolean();
    sp.viewCount = faker.number.int({ min: 0, max: 10000 });
    sp.orderCount = faker.number.int({ min: 0, max: 500 });
    sp.averageRating = parseFloat(faker.number.float({ min: 1, max: 5, fractionDigits: 1 }).toFixed(1));
    sp.creatorType = 'System Seeder';
    sp.updatorType = 'System Seeder';
    sp.creatorName = faker.person.fullName();
    sp.updaterName = faker.person.fullName();
    return sp;
});
