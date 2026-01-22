import { setSeederFactory } from 'typeorm-extension';
import { Category } from '../../entities/category.entity';

export default setSeederFactory(Category, (faker) => {
    const category = new Category();
    category.name = faker.commerce.department();
    category.slug = faker.helpers.slugify(category.name).toLowerCase() + '-' + faker.string.uuid();
    category.tag = faker.commerce.productAdjective();
    category.commission = parseFloat(faker.commerce.price({ min: 1, max: 15 }));
    category.imageUrl = faker.image.url();
    category.sequenceNo = faker.number.int({ min: 1, max: 100 });
    category.isPopular = faker.datatype.boolean();
    category.isForMedicine = true;
    category.isActive = true;
    category.creatorName = 'System Seeder';
    return category;
});
