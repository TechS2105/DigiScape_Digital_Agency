import bannerContents from '../api/Home/banner_api.js';
import homeAboutContents from '../api/Home/home_about_api.js';

const rootRouter = (req, res) => {

    res.render('../views/Home/index', {banner: bannerContents, about: homeAboutContents});

}

export default {

    rootRouter

}