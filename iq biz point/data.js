// A single source for all posts (visits and events)
const allPosts = [
    {
        id: '1',
        type: 'visit',
        title: 'Little Mushroom Farm Visit',
        content1: 'The first field trip planned by our business, we went to visit a mushroom production facility called "Little Farm".This mushroom production facility is located in the Dambawinna area. The mushroom production facility is managed by Mrs. "Manoja Prasanthi Marasinghe" and only 4 employees work under her.However, although she did not have a large amount of space to run the business, Mrs. Manoja had managed the place very neatly with the amount of space she had.There we were able to see how mushrooms are produced step by step. ',
        content2: 'What impressed all of us was how the mushroom seeds grew well in that medium and how the mushrooms grew very successfully. Here we were able to gain a lot of experience and many valuable facts for our future work. We were also able to learn many things that we did not know. We were able to learn how to prepare the medium for mushroom cultivation, how to plant the seeds, how to maintain the mushrooms, and how to harvest them. We were also able to learn about the challenges faced in mushroom cultivation and how to overcome them. Overall, it was a very informative and valuable visit that will help us in our future endeavors in the mushroom business.',
        name1: 'Rashmi Chathurya',
        name2: 'Vidusha Nisal',
        name3: 'Kavishka & Vidusha Nisal',
        date: '2025-09-05',
        category: 'Visit 01',
        image1: 'images/yt-1.jpeg',
        image2: 'images/open-1.jpeg',
        image3: 'images/image-1.jpg',
        image4: 'images/image-2.jpg',
        image5: 'images/image-3.jpg',
        comments: []
    },
   
    
];
allPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
