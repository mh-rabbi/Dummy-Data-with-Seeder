import { setSeederFactory } from 'typeorm-extension';
import { Product } from '../../entities/product.entity';

export default setSeederFactory(Product, (faker) => {
    const product = new Product();
    product.name = faker.commerce.productName();
    product.price = parseFloat(faker.commerce.price());
    return product;
});
