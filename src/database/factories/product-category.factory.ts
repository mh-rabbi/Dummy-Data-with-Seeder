import { setSeederFactory } from 'typeorm-extension';
import { ProductCategory } from '../../entities/product-category.entity';

export default setSeederFactory(ProductCategory, (faker) => {
    const pc = new ProductCategory();
    pc.productId = faker.number.int({ min: 1, max: 10000 });
    pc.categoryId = faker.number.int({ min: 1, max: 100 });
    pc.isActive = true;
    pc.creatorType = 'System Seeder';
    return pc;
});
