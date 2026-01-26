
import { setSeederFactory } from 'typeorm-extension';
import { Category } from '../../entities/category.entity';

export default setSeederFactory(Category, (faker) => {
    const category = new Category();
    category.name = faker.commerce.department();
    category.tag = faker.commerce.productAdjective();
    category.slug = faker.helpers.slugify(category.name).toLowerCase() + '-' + faker.string.uuid();
    category.commission = parseFloat(faker.commerce.price({ min: 1, max: 15 }));
    category.imagePath = `images/categories/${faker.string.alphanumeric(10)}.jpg`;
    category.imageUrl = faker.image.url();
    // Set parentId to null to avoid FK constraint violations
    // Categories will be top-level by default
    category.parentId = null;
    category.sequenceNo = faker.number.int({ min: 1, max: 100 });
    category.isPopular = faker.datatype.boolean();
    category.isForMedicine = faker.datatype.boolean();
    category.isActive = faker.datatype.boolean();
    category.createdBy = faker.number.int({ min: 1, max: 100 });
    category.updatedBy = faker.number.int({ min: 1, max: 100 });
    category.deletedBy = faker.number.int({ min: 1, max: 100 });
    category.creatorName = faker.person.fullName();
    category.updaterName = faker.person.fullName();
    return category;
});
