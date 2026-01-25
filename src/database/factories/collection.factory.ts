import { setSeederFactory } from 'typeorm-extension';
import { Collection } from '../../entities/collection.entity';

export default setSeederFactory(Collection, (faker) => {
    const col = new Collection();
    col.name = faker.helpers.arrayElement(['Best Sellers', 'New Arrivals', 'Essential Medicines', 'Baby Care', 'First Aid']);
    col.slug = faker.helpers.slugify(col.name).toLowerCase() + '-' + faker.string.uuid();
    col.imageUrl = `https://loremflickr.com/640/480/healthcare,medicine?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    col.sequenceNo = faker.number.int({ min: 1, max: 100 });
    col.isActive = true;
    col.type = 'Medicine';
    col.creatorName = 'System Seeder';
    return col;
});
