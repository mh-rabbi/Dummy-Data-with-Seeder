import { setSeederFactory } from 'typeorm-extension';
import { Brand } from '../../entities/brand.entity';

export default setSeederFactory(Brand, (faker) => {
    const brand = new Brand();
    brand.name = faker.company.name() + ' Pharma';
    brand.slug = faker.helpers.slugify(brand.name).toLowerCase() + '-' + faker.string.uuid();
    brand.imageUrl = `https://loremflickr.com/640/480/logo,medical?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    brand.isActive = true;
    brand.isFeatured = faker.datatype.boolean();
    brand.sequenceNo = faker.number.int({ min: 1, max: 100 });
    brand.creatorName = 'System Seeder';
    return brand;
});
