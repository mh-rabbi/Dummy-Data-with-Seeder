import { setSeederFactory } from 'typeorm-extension';
import { Collection } from '../../entities/collection.entity';

export default setSeederFactory(Collection, (faker) => {
    const col = new Collection();
    col.name = faker.commerce.productName() + ' Collection';
    col.slug = faker.helpers.slugify(col.name).toLowerCase() + '-' + faker.string.uuid();
    col.imageUrl = faker.image.url();
    col.sequenceNo = faker.number.int({ min: 1, max: 100 });
    col.isActive = true;
    col.type = faker.helpers.arrayElement(['Medicine', 'General', 'Healthcare']);
    col.creatorName = 'System Seeder';
    return col;
});
