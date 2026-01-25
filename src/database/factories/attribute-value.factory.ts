import { setSeederFactory } from 'typeorm-extension';
import { AttributeValue } from '../../entities/attribute-value.entity';

export default setSeederFactory(AttributeValue, (faker) => {
    const val = new AttributeValue();
    val.name = faker.commerce.productAdjective();
    val.slug = faker.helpers.slugify(val.name).toLowerCase() + '-' + faker.string.uuid();
    val.isActive = true;
    val.creatorName = 'System Seeder';
    return val;
});
