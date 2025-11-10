import { __ } from '@wordpress/i18n';

const CustomPlayer = ({ src, attributes }) => {
    const { posterImage } = attributes;

    const videoProps = {
        autoPlay: true,
        loop: true,
        muted: true, // Must be true for autoplay to work consistently
        src,
        controls: false,
        playsInline: true,
        className: 'bem-video',
        preload: 'auto',
        controlsList: 'default',
        poster: posterImage?.url
    };

    let playerControls = null;

    return (
        <>
            <video {...videoProps}>{__("Sorry, your browser doesn't support embedded videos.", 'bem-blocks')}</video>
            {playerControls}
        </>
    );
};

export default CustomPlayer;
