import { setSeederFactory } from 'typeorm-extension';
import { Shop } from '../../entities/shop.entity';

export default setSeederFactory(Shop, (faker) => {
    const shop = new Shop();
    shop.sellerId = faker.number.int({ min: 1, max: 1000 });
    shop.name = faker.company.name();
    shop.address = faker.location.streetAddress();
    shop.phone = faker.phone.number();
    shop.email = faker.internet.email();
    shop.lat = faker.location.latitude().toString();
    shop.lon = faker.location.longitude().toString();
    shop.location = faker.location.city();
    shop.bannerPath = `images/shops/banners/${faker.string.alphanumeric(10)}.jpg`;
    shop.bannerUrl = faker.image.url();
    shop.logoPath = `images/shops/logos/${faker.string.alphanumeric(10)}.jpg`;
    shop.logoUrl = faker.image.url();
    shop.status = faker.helpers.arrayElement(['active', 'inactive', 'pending', 'approved']);
    shop.isEnabledForSell = faker.datatype.boolean();
    shop.isActive = faker.datatype.boolean();
    shop.isShukheeMart = faker.datatype.boolean();
    shop.creatorType = 'System Seeder';
    shop.creatorName = faker.person.fullName();
    shop.updaterName = faker.person.fullName();
    shop.shopType = faker.helpers.arrayElement(['pharmacy', 'grocery', 'electronics', 'fashion']);
    return shop;
});
