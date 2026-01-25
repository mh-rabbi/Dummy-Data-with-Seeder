import { setSeederFactory } from 'typeorm-extension';
import { ProductAttribute } from '../../entities/product-attribute.entity';

export default setSeederFactory(ProductAttribute, (faker) => {
    const attr = new ProductAttribute();
    attr.creatorName = 'System Seeder';
    return attr;
});
