import bannerContents from '../api/Home/banner_api.js';
import homeAboutContents from '../api/Home/home_about_api.js';

/** Index Router  */
const rootRouter = (req, res) => {

    res.render('../views/Home/index', {banner: bannerContents, about: homeAboutContents});

}

/** About Us Router */
const aboutRouter = (req, res) => {

    res.render('../views/About/about');

}

export default {

    rootRouter,
    aboutRouter

}