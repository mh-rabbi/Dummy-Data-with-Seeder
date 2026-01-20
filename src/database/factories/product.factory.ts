import { setSeederFactory } from 'typeorm-extension';
import { Product } from '../../entities/product.entity';

export default setSeederFactory(Product, (faker) => {
    const product = new Product();
    product.productName = faker.commerce.productName();
    product.productQuantity = faker.number.int({ min: 1, max: 1000 });
    product.price = parseFloat(faker.commerce.price());
    return product;
});
