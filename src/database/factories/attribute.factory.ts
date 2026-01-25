import { setSeederFactory } from 'typeorm-extension';
import { Attribute } from '../../entities/attribute.entity';

export default setSeederFactory(Attribute, (faker) => {
    const attr = new Attribute();
    attr.name = faker.helpers.arrayElement(['Size', 'Color', 'Pack Size', 'Flavor']);
    attr.slug = faker.helpers.slugify(attr.name).toLowerCase() + '-' + faker.string.uuid();
    attr.isActive = true;
    attr.creatorName = 'System Seeder';
    return attr;
});
