//Aos
AOS.init({
    duration: 1000,
});

//banner_list
const banner_list = new Swiper(".banner_list", {
    navigation: { //슬라이드 방향버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", // 이전 슬라이드
    },
    autoplay: { // 자동슬라이드
        delay: 3000, // 3초 대기시간 시간변경가능
        disableOnInteraction: false,
    },
    loop: true,
});

$(".pause").click(function () {
    banner_list.autoplay.stop();
    $(".pause").hide();
    $(".play").show();
});
$(".play").click(function () {
    banner_list.autoplay.start();
    $(".pause").show();
    $(".play").hide();
});

//best_list
const best_list = new Swiper(".best_list", {
    breakpoints: {
        0: {
            slidesPerView: 2,
        },
        1000: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 4,
        },
    },

    centeredSlides: true,
    loop: true,
    autoplay: { // 자동슬라이드
        delay: 3000, // 3초 대기시간 시간변경가능
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        type: "progressbar", //버튼 종류 설정 'bullets'/'fra'/'progressbar'
        clickable: true, //버튼 클릭 여부
    },

});

// new
$(".new_txt button").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
    let num = $(this).index();
    $(".new_img a").eq(num).fadeIn().siblings().hide();
});