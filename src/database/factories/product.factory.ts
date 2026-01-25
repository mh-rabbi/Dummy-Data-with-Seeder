import { setSeederFactory } from 'typeorm-extension';
import { Product } from '../../entities/product.entity';

export default setSeederFactory(Product, (faker) => {
    const product = new Product();
    product.name = faker.commerce.productName() + ' ' + faker.helpers.arrayElement(['Tablet', 'Capsule', 'Syrup', 'Gel']);
    product.slug = faker.helpers.slugify(product.name).toLowerCase() + '-' + faker.string.uuid();
    product.description = faker.commerce.productDescription();
    product.imageUrl = `https://loremflickr.com/640/480/pills,medicine?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    product.status = 'Approved';
    product.isActive = true;
    product.isPublished = true;
    product.type = 'Simple';
    product.creatorName = 'System Seeder';
    return product;
});
