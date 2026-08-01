import { Exercise, ExerciseType, ObjectItem } from '../types';

export const OBJECT_ITEMS: Record<ObjectItem['type'], ObjectItem> = {
  apple: { id: 'apple', type: 'apple', label: 'Quả táo', icon: '🍎', color: 'bg-red-100 border-red-300 text-red-600' },
  carrot: { id: 'carrot', type: 'carrot', label: 'Củ cà rốt', icon: '🥕', color: 'bg-orange-100 border-orange-300 text-orange-600' },
  star: { id: 'star', type: 'star', label: 'Ngôi sao', icon: '⭐', color: 'bg-yellow-100 border-yellow-300 text-yellow-600' },
  duck: { id: 'duck', type: 'duck', label: 'Chú vịt', icon: '🐥', color: 'bg-amber-100 border-amber-300 text-amber-600' },
  car: { id: 'car', type: 'car', label: 'Chiếc ô tô', icon: '🚗', color: 'bg-blue-100 border-blue-300 text-blue-600' },
  candy: { id: 'candy', type: 'candy', label: 'Kẹo ngọt', icon: '🍬', color: 'bg-pink-100 border-pink-300 text-pink-600' },
  fish: { id: 'fish', type: 'fish', label: 'Chú cá', icon: '🐟', color: 'bg-cyan-100 border-cyan-300 text-cyan-600' },
  balloon: { id: 'balloon', type: 'balloon', label: 'Bóng bay', icon: '🎈', color: 'bg-purple-100 border-purple-300 text-purple-600' },
};

const OBJECT_TYPES: ObjectItem['type'][] = ['apple', 'carrot', 'star', 'duck', 'car', 'candy', 'fish', 'balloon'];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateOptions(correctAnswer: number | string, isComparison = false): (number | string)[] {
  if (isComparison) {
    return ['>', '<', '='];
  }

  const ansNum = typeof correctAnswer === 'number' ? correctAnswer : parseInt(correctAnswer, 10);
  const optionsSet = new Set<number>();
  optionsSet.add(ansNum);

  let attempts = 0;
  while (optionsSet.size < 4 && attempts < 30) {
    attempts++;
    const offset = getRandomInt(-3, 3);
    const candidate = ansNum + offset;
    if (candidate >= 0 && candidate <= 10 && candidate !== ansNum) {
      optionsSet.add(candidate);
    } else {
      const fallback = getRandomInt(0, 10);
      optionsSet.add(fallback);
    }
  }

  const result = Array.from(optionsSet);
  // Shuffle options
  return result.sort(() => Math.random() - 0.5);
}

// Generate single exercise based on type or lesson topic
export function generateExercise(type: ExerciseType, maxScope: number = 10): Exercise {
  const objType = getRandomItem(OBJECT_TYPES);
  const objInfo = OBJECT_ITEMS[objType];
  const id = 'ex_' + Math.random().toString(36).substring(2, 9);

  switch (type) {
    case 'count_objects': {
      const count = getRandomInt(1, maxScope);
      const options = generateOptions(count);
      return {
        id,
        type: 'count_objects',
        questionText: `Bé hãy đếm xem có bao nhiêu ${objInfo.label.toLowerCase()} dưới đây nhé?`,
        speakText: `Bé đếm xem có bao nhiêu ${objInfo.label.toLowerCase()} nhé?`,
        num1: count,
        num2: 0,
        operator: '=',
        correctAnswer: count,
        options,
        objectType: objType,
        hintText: `Bé chạm vào từng ${objInfo.label.toLowerCase()} để đếm từng con số 1, 2, 3... nhé!`,
      };
    }

    case 'compare_numbers': {
      const num1 = getRandomInt(0, maxScope);
      let num2 = getRandomInt(0, maxScope);
      // Sometimes make them equal
      if (Math.random() < 0.3) num2 = num1;

      let correctOp: '>' | '<' | '=' = '=';
      if (num1 > num2) correctOp = '>';
      else if (num1 < num2) correctOp = '<';

      return {
        id,
        type: 'compare_numbers',
        questionText: `Hãy chọn dấu thích hợp (>, <, =) để so sánh ${num1} và ${num2}:`,
        speakText: `So sánh ${num1} và ${num2}. Điền dấu lớn hơn, bé hơn hay bằng?`,
        num1,
        num2,
        operator: correctOp,
        correctAnswer: correctOp,
        options: ['>', '<', '='],
        objectType: objType,
        hintText: `Nhóm bên nào có nhiều ${objInfo.label.toLowerCase()} hơn hả bé?`,
      };
    }

    case 'visual_addition': {
      const num1 = getRandomInt(1, Math.min(6, maxScope - 1));
      const num2 = getRandomInt(1, maxScope - num1);
      const answer = num1 + num2;

      return {
        id,
        type: 'visual_addition',
        questionText: `Có ${num1} ${objInfo.label.toLowerCase()} thêm ${num2} ${objInfo.label.toLowerCase()}. Hỏi có tất cả bao nhiêu?`,
        speakText: `${num1} cộng ${num2} bằng bao nhiêu hả bé?`,
        num1,
        num2,
        operator: '+',
        correctAnswer: answer,
        options: generateOptions(answer),
        objectType: objType,
        hintText: `Bé đếm gộp cả 2 nhóm ${objInfo.label.toLowerCase()} lại nhé!`,
      };
    }

    case 'visual_subtraction': {
      const num1 = getRandomInt(2, maxScope);
      const num2 = getRandomInt(1, num1);
      const answer = num1 - num2;

      return {
        id,
        type: 'visual_subtraction',
        questionText: `Có ${num1} ${objInfo.label.toLowerCase()}, bớt đi ${num2} ${objInfo.label.toLowerCase()}. Còn lại bao nhiêu?`,
        speakText: `${num1} trừ ${num2} bằng bao nhiêu?`,
        num1,
        num2,
        operator: '-',
        correctAnswer: answer,
        options: generateOptions(answer),
        objectType: objType,
        crossedOutCount: num2,
        hintText: `Bé đếm số ${objInfo.label.toLowerCase()} chưa bị gạch bỏ nhé!`,
      };
    }

    case 'number_addition': {
      const num1 = getRandomInt(0, Math.min(7, maxScope));
      const num2 = getRandomInt(0, maxScope - num1);
      const answer = num1 + num2;

      return {
        id,
        type: 'number_addition',
        questionText: `Thực hiện phép tính: ${num1} + ${num2} = ?`,
        speakText: `${num1} cộng ${num2} bằng bao nhiêu?`,
        num1,
        num2,
        operator: '+',
        correctAnswer: answer,
        options: generateOptions(answer),
        objectType: objType,
      };
    }

    case 'number_subtraction': {
      const num1 = getRandomInt(1, maxScope);
      const num2 = getRandomInt(0, num1);
      const answer = num1 - num2;

      return {
        id,
        type: 'number_subtraction',
        questionText: `Thực hiện phép tính: ${num1} - ${num2} = ?`,
        speakText: `${num1} trừ ${num2} bằng bao nhiêu?`,
        num1,
        num2,
        operator: '-',
        correctAnswer: answer,
        options: generateOptions(answer),
        objectType: objType,
      };
    }

    case 'fill_missing': {
      const isAdd = Math.random() > 0.4;
      if (isAdd) {
        const num1 = getRandomInt(1, maxScope - 1);
        const answer = getRandomInt(1, maxScope - num1);
        const total = num1 + answer;

        return {
          id,
          type: 'fill_missing',
          questionText: `Tìm số còn thiếu trong ô trống: ${num1} + [ ? ] = ${total}`,
          speakText: `${num1} cộng mấy để bằng ${total}?`,
          num1,
          num2: total,
          operator: '+',
          correctAnswer: answer,
          options: generateOptions(answer),
          objectType: objType,
          hintText: `Đếm tiếp từ ${num1} cho tới ${total} xem thêm bao nhiêu nhé!`,
        };
      } else {
        const num1 = getRandomInt(2, maxScope);
        const answer = getRandomInt(1, num1);
        const total = num1 - answer;

        return {
          id,
          type: 'fill_missing',
          questionText: `Tìm số còn thiếu: ${num1} - [ ? ] = ${total}`,
          speakText: `${num1} trừ mấy để bằng ${total}?`,
          num1,
          num2: total,
          operator: '-',
          correctAnswer: answer,
          options: generateOptions(answer),
          objectType: objType,
          hintText: `Xoá bớt bao nhiêu để từ ${num1} còn lại ${total}?`,
        };
      }
    }

    case 'double_op': {
      const num1 = getRandomInt(1, 4);
      const num2 = getRandomInt(1, 3);
      const num3 = getRandomInt(1, Math.max(1, maxScope - (num1 + num2)));
      const answer = num1 + num2 + num3;

      return {
        id,
        type: 'double_op',
        questionText: `Tính nhanh: ${num1} + ${num2} + ${num3} = ?`,
        speakText: `${num1} cộng ${num2} cộng ${num3} bằng bao nhiêu?`,
        num1,
        num2,
        num3,
        operator: '+',
        secondOperator: '+',
        correctAnswer: answer,
        options: generateOptions(answer),
        objectType: objType,
      };
    }

    case 'story_math': {
      const stories = [
        {
          person: 'Gấu Misa',
          item: 'quả táo đỏ',
          obj: 'apple' as ObjectItem['type'],
          type: 'add',
          template: (n1: number, n2: number) => `Gấu Misa có ${n1} quả táo đỏ. Bạn Thỏ tặng thêm ${n2} quả táo nữa. Hỏi Gấu Misa có tất cả bao nhiêu quả táo?`,
        },
        {
          person: 'Thỏ Ngọc',
          item: 'củ cà rốt',
          obj: 'carrot' as ObjectItem['type'],
          type: 'sub',
          template: (n1: number, n2: number) => `Thỏ Ngọc thu hoạch được ${n1} củ cà rốt tươi ngon. Thỏ Ngọc đã ăn mất ${n2} củ. Hỏi Thỏ Ngọc còn lại bao nhiêu củ cà rốt?`,
        },
        {
          person: 'Rồng Con',
          item: 'ngôi sao may mắn',
          obj: 'star' as ObjectItem['type'],
          type: 'add',
          template: (n1: number, n2: number) => `Rồng Con tìm thấy ${n1} ngôi sao sáng. Sau đó tìm thêm được ${n2} ngôi sao nữa. Hỏi Rồng Con có tất cả mấy ngôi sao?`,
        },
        {
          person: 'Mèo Máy',
          item: 'chiếc kẹo ngọt',
          obj: 'candy' as ObjectItem['type'],
          type: 'sub',
          template: (n1: number, n2: number) => `Mèo Máy làm được ${n1} chiếc kẹo ngọt. Mèo Máy chia cho các bạn ${n2} chiếc kẹo. Hỏi Mèo Máy còn lại mấy chiếc kẹo?`,
        },
        {
          person: 'Chú Ong Vàng',
          item: 'bông hoa rực rỡ',
          obj: 'star' as ObjectItem['type'],
          type: 'add',
          template: (n1: number, n2: number) => `Chú Ong Vàng hút mật ở ${n1} bông hoa vàng. Rồi bay tiếp đến ${n2} bông hoa đỏ. Hỏi Ong Vàng đã thăm bao nhiêu bông hoa?`,
        },
        {
          person: 'Chú Cún LuLu',
          item: 'khúc xương ngon',
          obj: 'duck' as ObjectItem['type'],
          type: 'sub',
          template: (n1: number, n2: number) => `Chú Cún LuLu đào được ${n1} chú vịt đồ chơi. LuLu đem tặng bạn Sóc ${n2} chú. Hỏi LuLu còn lại mấy chú vịt?`,
        },
        {
          person: 'Khủng Long Xanh',
          item: 'quả bóng bay',
          obj: 'balloon' as ObjectItem['type'],
          type: 'add',
          template: (n1: number, n2: number) => `Khủng Long Xanh thổi được ${n1} quả bóng bay màu tím. Bạn Rùa thổi giúp thêm ${n2} quả bóng nữa. Hỏi cả hai có mấy quả bóng?`,
        },
        {
          person: 'Bé Na',
          item: 'chiếc xe ô tô',
          obj: 'car' as ObjectItem['type'],
          type: 'sub',
          template: (n1: number, n2: number) => `Bé Na xếp ${n1} chiếc ô tô đồ chơi trên sàn. Bé cất bớt ${n2} chiếc vào hộp. Hỏi trên sàn còn lại mấy chiếc ô tô?`,
        },
        {
          person: 'Chú Cá Nhỏ',
          item: 'chú cá xinh',
          obj: 'fish' as ObjectItem['type'],
          type: 'add',
          template: (n1: number, n2: number) => `Trong hồ có ${n1} chú cá bơi lội. Có thêm ${n2} chú cá bơi đến nhập đàn. Hỏi trong hồ bây giờ có tất cả mấy chú cá?`,
        },
      ];

      const chosenStory = getRandomItem(stories);
      if (chosenStory.type === 'add') {
        const num1 = getRandomInt(1, 5);
        const num2 = getRandomInt(1, Math.max(1, 10 - num1));
        const ans = num1 + num2;
        return {
          id,
          type: 'story_math',
          questionText: chosenStory.template(num1, num2),
          speakText: chosenStory.template(num1, num2),
          num1,
          num2,
          operator: '+',
          correctAnswer: ans,
          options: generateOptions(ans),
          objectType: chosenStory.obj,
        };
      } else {
        const num1 = getRandomInt(2, 10);
        const num2 = getRandomInt(1, num1);
        const ans = num1 - num2;
        return {
          id,
          type: 'story_math',
          questionText: chosenStory.template(num1, num2),
          speakText: chosenStory.template(num1, num2),
          num1,
          num2,
          operator: '-',
          correctAnswer: ans,
          options: generateOptions(ans),
          objectType: chosenStory.obj,
        };
      }
    }

    default:
      return generateExercise('number_addition', 10);
  }
}

// Generate set of exercises for a given lesson level (supports up to 50 exercises)
export function generateExerciseBatch(topic: string, count = 50): Exercise[] {
  const exercises: Exercise[] = [];
  const generatedSignatures = new Set<string>();

  for (let i = 0; i < count; i++) {
    let ex: Exercise;
    let attempts = 0;

    do {
      attempts++;
      switch (topic) {
        case 'count':
          ex = generateExercise('count_objects', 10);
          break;
        case 'compare':
          ex = generateExercise('compare_numbers', 10);
          break;
        case 'add5':
          ex = generateExercise(Math.random() > 0.5 ? 'visual_addition' : 'number_addition', 5);
          break;
        case 'sub5':
          ex = generateExercise(Math.random() > 0.5 ? 'visual_subtraction' : 'number_subtraction', 5);
          break;
        case 'add10':
          ex = generateExercise(Math.random() > 0.4 ? 'visual_addition' : 'number_addition', 10);
          break;
        case 'sub10':
          ex = generateExercise(Math.random() > 0.4 ? 'visual_subtraction' : 'number_subtraction', 10);
          break;
        case 'missing':
          ex = generateExercise('fill_missing', 10);
          break;
        case 'double':
          ex = generateExercise('double_op', 10);
          break;
        case 'story':
          ex = generateExercise('story_math', 10);
          break;
        case 'boss': {
          const typesList: ExerciseType[] = ['visual_addition', 'visual_subtraction', 'fill_missing', 'story_math', 'compare_numbers', 'double_op'];
          ex = generateExercise(getRandomItem(typesList), 10);
          break;
        }
        default:
          ex = generateExercise('number_addition', 10);
      }

      const sig = `${ex.type}_${ex.num1}_${ex.num2}_${ex.operator}_${ex.correctAnswer}`;
      if (!generatedSignatures.has(sig) || attempts > 15) {
        generatedSignatures.add(sig);
        break;
      }
    } while (attempts <= 15);

    exercises.push(ex);
  }

  return exercises;
}

