// all js for the home page
import ready from 'domready';
import $ from 'jquery';
// import 'slick-carousel';
// import gsap from 'gsap';
import Lenis from 'lenis';

export default class Home {
    constructor() {
        this.init();
    }

    init() {
        this.demoFunction();
    }

    demoFunction() {
        console.log('this is only available for the home page .. check enqueue-scripts.php how they are added');
        

        // Initialize Lenis
        const lenis = new Lenis({
            autoRaf: true,
        });

        // Listen for the scroll event and log the event data
        lenis.on('scroll', (e) => {
            console.log(e);
        });
    }
}

ready(() => {
    new Home();
});