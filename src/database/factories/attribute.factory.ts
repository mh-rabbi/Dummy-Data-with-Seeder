
import { setSeederFactory } from 'typeorm-extension';
import { Attribute } from '../../entities/attribute.entity';

export default setSeederFactory(Attribute, (faker) => {
    const attribute = new Attribute();
    attribute.name = faker.commerce.productAdjective();
    attribute.slug = faker.helpers.slugify(attribute.name).toLowerCase() + '-' + faker.string.uuid();
    attribute.isActive = faker.datatype.boolean();
    attribute.createdBy = faker.number.int({ min: 1, max: 100 });
    attribute.updatedBy = faker.number.int({ min: 1, max: 100 });
    attribute.creatorName = faker.person.fullName();
    attribute.updaterName = faker.person.fullName();
    return attribute;
});
