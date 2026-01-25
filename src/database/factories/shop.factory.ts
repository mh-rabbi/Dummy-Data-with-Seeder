import { setSeederFactory } from 'typeorm-extension';
import { Shop } from '../../entities/shop.entity';

export default setSeederFactory(Shop, (faker) => {
    const shop = new Shop();
    shop.name = faker.company.name() + ' Pharmacy';
    shop.address = faker.location.streetAddress();
    shop.phone = faker.phone.number();
    shop.email = faker.internet.email();
    shop.logoUrl = `https://loremflickr.com/320/240/pharmacy,logo?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    shop.bannerUrl = `https://loremflickr.com/1280/400/store,medical?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    shop.status = 'Approved';
    shop.isActive = true;
    shop.isEnabledForSell = true;
    shop.shopType = 'Pharma';
    shop.creatorName = 'System Seeder';
    shop.location = { type: 'Point', coordinates: [faker.location.longitude(), faker.location.latitude()] };
    return shop;
});
