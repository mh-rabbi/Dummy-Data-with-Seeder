import { setSeederFactory } from 'typeorm-extension';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';

export default setSeederFactory(GenericNameSafetyAdvice, (faker) => {
    const advice = new GenericNameSafetyAdvice();
    advice.safetyAdviceId = faker.number.int({ min: 1, max: 100 });
    advice.description = faker.lorem.paragraphs(2);
    advice.imageUrl = `https://loremflickr.com/640/480/medicine,hospital?lock=${faker.number.int({ min: 1, max: 10000 })}`;
    advice.isActive = true;
    advice.creatorName = 'System Seeder';
    return advice;
});
