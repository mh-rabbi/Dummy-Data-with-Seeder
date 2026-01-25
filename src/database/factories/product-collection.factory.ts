import { setSeederFactory } from 'typeorm-extension';
import { ProductCollection } from '../../entities/product-collection.entity';

export default setSeederFactory(ProductCollection, (faker) => {
    const pc = new ProductCollection();
    pc.creatorName = 'System Seeder';
    return pc;
});
