const DESKTOP = 1700;
const LAPTOP = 1366;
const TABLET = 1100;
const TABLET_MEDIUM = 930;
const TABLET_SMALL = 740;
const MOBILE = 620;
const MOBILE_MEDIUM = 420;
const START_POINT = 1;

const steps = new Swiper(".steps__slider", {
    slidesPerView: 3,
    enabled: false,
    observer: true,
    observeParents: true,
    watchOverflow: true,
    navigation: {
        prevEl: '.steps__navigation-prev',
        nextEl: '.steps__navigation-next',
    },
    grid: {
        cols: 3,
        rows: 2,
        fill: "row"
    },
    breakpoints: {
        [START_POINT]: {
            slidesPerView: 1,
            enabled: true,
            spaceBetween: 40,
            grid: {
                cols: 2,
                rows: 3,
                fill: "row"
            },
        },
        [TABLET_MEDIUM]: {
            slidesPerView: "auto",
            enabled: false
        }

    }
})


const nomads = new Swiper(".nomads__mb-slider", {
    spaceBetween: 25,
    slidesPerView: 3,
    navigation: {
        prevEl: '.nomads__navigation-prev',
        nextEl: '.nomads__navigation-next',
    },
    breakpoints: {
        [START_POINT]: {
            slidesPerView: 1,
            enabled: true,
            spaceBetween: 25,
        },
        [MOBILE]: {
            slidesPerView: 2,
            enabled: true,
            spaceBetween: 25,
        },
        [TABLET_MEDIUM]: {        
            enabled: false
        }

    }
})