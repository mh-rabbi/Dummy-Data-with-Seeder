import { setSeederFactory } from 'typeorm-extension';
import { ProductAttribute } from '../../entities/product-attribute.entity';

export default setSeederFactory(ProductAttribute, (faker) => {
    const pa = new ProductAttribute();
    pa.productId = faker.number.int({ min: 1, max: 10000 });
    pa.attributeId = faker.number.int({ min: 1, max: 100 });
    pa.isActive = true;
    pa.creatorType = 'System Seeder';
    return pa;
});
