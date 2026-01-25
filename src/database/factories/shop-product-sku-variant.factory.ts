import { setSeederFactory } from 'typeorm-extension';
import { ShopProductSKUVariant } from '../../entities/shop-product-sku-variant.entity';

export default setSeederFactory(ShopProductSKUVariant, (faker) => {
    const variant = new ShopProductSKUVariant();
    variant.creatorName = 'System Seeder';
    return variant;
});
