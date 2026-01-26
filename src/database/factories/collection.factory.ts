
import { setSeederFactory } from 'typeorm-extension';
import { Collection } from '../../entities/collection.entity';

export default setSeederFactory(Collection, (faker) => {
    const col = new Collection();
    col.name = faker.commerce.productName() + ' Collection';
    col.slug = faker.helpers.slugify(col.name).toLowerCase() + '-' + faker.string.uuid();
    col.imagePath = `images/collections/${faker.string.alphanumeric(10)}.jpg`;
    col.imageUrl = faker.image.url();
    col.sequenceNo = faker.number.int({ min: 1, max: 100 });
    col.isActive = faker.datatype.boolean();
    col.type = faker.helpers.arrayElement(['Medicine', 'General', 'Healthcare']);
    col.createdBy = faker.number.int({ min: 1, max: 100 });
    col.updatedBy = faker.number.int({ min: 1, max: 100 });
    col.deletedBy = faker.number.int({ min: 1, max: 100 });
    col.creatorName = faker.person.fullName();
    col.updaterName = faker.person.fullName();
    return col;
});
