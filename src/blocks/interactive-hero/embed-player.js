import { addQueryArgs } from '@wordpress/url';
import { __ } from '@wordpress/i18n';
import CustomPlayer from './custom-player';

const EmbedPlayer = ({ attributes = {}, anchor, isEdit }) => {
    let iframeMarkup = null;

    const { videoSource, vimeoUrl, customVideo, externalCustomVideoUrl, isExternalCustomUrl } = attributes;

    switch (videoSource) {
        case 'vimeo': {
            iframeMarkup = (
                <video
                    className="bem-video"
                    id="bgVideo"
                    autoPlay
                    loop
                    muted
                    playsInline
                    data-autoplay
                    data-type="kppassive"
                    src={vimeoUrl}
                >
                    <source type="video/mp4" data-type="kppassive" data-kpvideosrc={vimeoUrl} />
                </video>
            );
            break;
        }

        case 'custom': {
            const customVideoUrl = isExternalCustomUrl ? externalCustomVideoUrl : customVideo;

            if (!customVideoUrl) {
                console.warn('Missing custom video URL');
                break;
            }

            iframeMarkup = <CustomPlayer src={customVideoUrl} attributes={attributes} anchor={anchor} isEdit={isEdit} />;
            break;
        }

        default: {
            iframeMarkup = <p>{__('Unsupported video source.', 'bem-blocks')}</p>;
        }
    }

    return <>{iframeMarkup || <p>{__('No video available.', 'bem-blocks')}</p>}</>;
};

export default EmbedPlayer;
