import { setSeederFactory } from 'typeorm-extension';
import { ProductCollection } from '../../entities/product-collection.entity';

export default setSeederFactory(ProductCollection, (faker) => {
    const pc = new ProductCollection();
    pc.productId = faker.number.int({ min: 1, max: 10000 });
    pc.collectionId = faker.number.int({ min: 1, max: 50 });
    pc.isActive = true;
    pc.creatorType = 'System Seeder';
    return pc;
});
