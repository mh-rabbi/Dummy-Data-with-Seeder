import { setSeederFactory } from 'typeorm-extension';
import { ShopProduct } from '../../entities/shop-product.entity';

export default setSeederFactory(ShopProduct, (faker) => {
    const sp = new ShopProduct();
    sp.status = 'Approved';
    sp.isActive = true;
    sp.isFeatured = faker.datatype.boolean();
    sp.creatorType = 'Seller';
    sp.creatorName = 'System Seeder';
    return sp;
});
