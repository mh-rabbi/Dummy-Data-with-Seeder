import { setSeederFactory } from 'typeorm-extension';
import { ProductCategory } from '../../entities/product-category.entity';

export default setSeederFactory(ProductCategory, (faker) => {
    const pc = new ProductCategory();
    pc.creatorName = 'System Seeder';
    return pc;
});
