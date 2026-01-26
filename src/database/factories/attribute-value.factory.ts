
import { setSeederFactory } from 'typeorm-extension';
import { AttributeValue } from '../../entities/attribute-value.entity';

export default setSeederFactory(AttributeValue, (faker) => {
    const value = new AttributeValue();
    value.attributeId = faker.number.int({ min: 1, max: 100 });
    value.name = faker.commerce.productMaterial();
    value.slug = faker.helpers.slugify(value.name).toLowerCase() + '-' + faker.string.uuid();
    value.isActive = faker.datatype.boolean();
    value.createdBy = faker.number.int({ min: 1, max: 100 });
    value.updatedBy = faker.number.int({ min: 1, max: 100 });
    value.creatorName = faker.person.fullName();
    value.updaterName = faker.person.fullName();
    return value;
});
