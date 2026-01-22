import { setSeederFactory } from 'typeorm-extension';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';

export default setSeederFactory(GenericNameSafetyAdvice, (faker) => {
    const advice = new GenericNameSafetyAdvice();
    advice.safetyAdviceId = faker.number.int({ min: 1, max: 1000 }); // Fix for NOT NULL constraint
    advice.description = faker.lorem.paragraphs(2);
    advice.imageUrl = faker.image.url();
    advice.isActive = true;
    advice.creatorName = 'System Seeder';
    return advice;
});
