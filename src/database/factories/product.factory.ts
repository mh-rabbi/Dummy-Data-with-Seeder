
import { setSeederFactory } from 'typeorm-extension';
import { Product } from '../../entities/product.entity';

export default setSeederFactory(Product, (faker) => {
    const product = new Product();
    product.name = faker.commerce.productName();
    product.genericNameId = faker.number.int({ min: 1, max: 10000 });
    product.slug = faker.helpers.slugify(product.name).toLowerCase() + '-' + faker.string.uuid();
    product.description = faker.lorem.paragraph();
    product.brandId = faker.number.int({ min: 1, max: 500 });
    product.collectionId = faker.number.int({ min: 1, max: 50 });
    product.categoryId = faker.number.int({ min: 1, max: 100 });
    product.imagePath = `images/products/${faker.string.alphanumeric(10)}.jpg`;
    product.imageUrl = faker.image.url();
    product.youtubeInfo = faker.internet.url();
    product.reason = faker.lorem.sentence();
    product.status = faker.helpers.arrayElement(['active', 'inactive', 'pending']);
    product.isActive = faker.datatype.boolean();
    product.type = faker.helpers.arrayElement(['singleselect', 'multiselect']);
    product.isTagged = faker.datatype.boolean();
    product.isPublished = faker.datatype.boolean();
    product.isFrozen = faker.datatype.boolean();
    product.isFragile = faker.datatype.boolean();
    product.isLiquid = faker.datatype.boolean();
    product.isHygenic = faker.datatype.boolean();
    product.createdBy = faker.number.int({ min: 1, max: 100 });
    product.creatorType = 'System Seeder';
    product.updatedBy = faker.number.int({ min: 1, max: 100 });
    product.updatorType = 'System Seeder';
    product.creatorName = faker.person.fullName();
    product.updaterName = faker.person.fullName();
    product.deletedBy = faker.number.int({ min: 1, max: 100 });
    return product;
});
