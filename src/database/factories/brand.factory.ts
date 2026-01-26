
import { setSeederFactory } from 'typeorm-extension';
import { Brand } from '../../entities/brand.entity';

export default setSeederFactory(Brand, (faker) => {
    const brand = new Brand();
    brand.name = faker.company.name();
    brand.slug = faker.helpers.slugify(brand.name).toLowerCase() + '-' + faker.string.uuid();
    brand.imagePath = `images/brands/${faker.string.alphanumeric(10)}.jpg`;
    brand.imageUrl = faker.image.url();
    brand.isActive = faker.datatype.boolean();
    brand.isFeatured = faker.datatype.boolean();
    brand.sequenceNo = faker.number.int({ min: 1, max: 100 });
    brand.createdBy = faker.number.int({ min: 1, max: 100 });
    brand.updatedBy = faker.number.int({ min: 1, max: 100 });
    brand.deletedBy = faker.number.int({ min: 1, max: 100 });
    brand.creatorName = faker.person.fullName();
    brand.updaterName = faker.person.fullName();
    return brand;
});
