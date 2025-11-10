/* eslint-disable no-useless-escape */
/**
 * WordPress Dependencies
 */
import { BlockControls, InspectorControls, MediaUpload, PanelColorSettings, RichText, useBlockProps } from '@wordpress/block-editor';
import {
    PanelBody,
    RangeControl,
    SelectControl,
    TextareaControl,
    TextControl,
    ToolbarButton,
    ToolbarGroup,
    BaseControl,
    ToggleControl,
    Button
} from '@wordpress/components';
import { Fragment, useEffect, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import EmbedPlayer from './embed-player';

const VIDEO_SOURCE = [
    { label: __('Vimeo', 'bem-blocks'), value: 'vimeo' },
    { label: __('Custom', 'bem-blocks'), value: 'custom' }
];

// block edit function
const Edit = props => {
    const { attributes, setAttributes, isSelected } = props;
    const {
        posterImage,
        title,
        titleTag,
        description,
        primaryBtnText,
        primaryBtnUrl,
        secondaryBtnText,
        secondaryBtnUrl,
        tickerText,
        height,
        textColor,
        pbtnTextColor,
        pbtnBgColor,
        sbtnTextColor,
        sbtnBgColor,
        // video attributes
        videoSource,
        youtubeUrl,
        vimeoUrl,
        isExternalCustomUrl,
        externalCustomVideoUrl,
        customVideo
    } = attributes;

    // Create CSS custom properties object
    const cssCustomProperties = {
        ...(height && { '--hero-height': `${height}px` }),
        ...(textColor && { '--text-color': textColor }),
        ...(pbtnTextColor && { '--pbtn-color': pbtnTextColor }),
        ...(pbtnBgColor && { '--pbtn-bg': pbtnBgColor }),
        ...(sbtnTextColor && { '--sbtn-color': sbtnTextColor }),
        ...(sbtnBgColor && { '--sbtn-bg': sbtnBgColor })
    };

    // block props with inline styles for CSS variables
    const blockProps = useBlockProps({
        style: cssCustomProperties
    });

    // Update block style attribute when colors/dimensions change
    useEffect(() => {
        setAttributes({
            blockStyle: cssCustomProperties
        });
    }, [height, textColor, pbtnTextColor, pbtnBgColor, sbtnTextColor, sbtnBgColor]);

    return (
        <Fragment>
            <BlockControls>
                <ToolbarGroup>
                    <MediaUpload
                        onSelect={media => {
                            setAttributes({
                                posterImage: {
                                    url: media.url,
                                    alt: media.alt,
                                    id: media.id
                                }
                            });
                        }}
                        allowedTypes={['image']}
                        multiple={false}
                        value={posterImage?.id}
                        render={({ open }) => (
                            <ToolbarButton
                                className="components-toolbar__control"
                                label={posterImage?.url ? __('Change Image', 'bem-blocks') : __('Upload Image', 'bem-blocks')}
                                icon="format-image"
                                onClick={open}
                            />
                        )}
                    />
                    {posterImage?.url && (
                        <ToolbarButton
                            className="components-toolbar__control"
                            label={__('Remove Image', 'bem-blocks')}
                            icon="trash"
                            onClick={() => setAttributes({ posterImage: null })}
                        />
                    )}
                </ToolbarGroup>
            </BlockControls>
            {isSelected && (
                <InspectorControls>
                    <PanelBody>
                        <RangeControl
                            label={__('Container Height', 'bem-blocks')}
                            value={height}
                            onChange={v => setAttributes({ height: v })}
                            min={100}
                            max={2000}
                            allowReset={true}
                            resetFallbackValue={750}
                        />
                        <SelectControl
                            label={__('Select Title Tag', 'bem-blocks')}
                            value={titleTag}
                            options={[
                                { label: __('H1', 'bem-blocks'), value: 'h1' },
                                { label: __('H2', 'bem-blocks'), value: 'h2' },
                                { label: __('H3', 'bem-blocks'), value: 'h3' },
                                { label: __('H4', 'bem-blocks'), value: 'h4' },
                                { label: __('H5', 'bem-blocks'), value: 'h5' },
                                { label: __('H6', 'bem-blocks'), value: 'h6' },
                                { label: __('P', 'bem-blocks'), value: 'p' }
                            ]}
                            onChange={value => setAttributes({ titleTag: value })}
                        />
                        <TextareaControl
                            label={__('Ticker Text', 'bem-blocks')}
                            value={tickerText}
                            onChange={v =>
                                setAttributes({
                                    tickerText: v
                                })
                            }
                        />
                    </PanelBody>
                    <PanelBody title={__('Video', 'bem-blocks')} initialOpen={false}>
                        <SelectControl
                            label={__('Video Source', 'bem-blocks')}
                            value={videoSource}
                            options={VIDEO_SOURCE}
                            onChange={value =>
                                setAttributes({
                                    videoSource: value
                                })
                            }
                        />
                        {videoSource === 'youtube' && (
                            <TextControl
                                label={__('URL', 'bem-blocks')}
                                value={youtubeUrl || ''}
                                onChange={value =>
                                    setAttributes({
                                        youtubeUrl: value
                                    })
                                }
                            />
                        )}
                        {videoSource === 'vimeo' && (
                            <TextControl
                                label={__('URL', 'bem-blocks')}
                                value={vimeoUrl || ''}
                                onChange={value =>
                                    setAttributes({
                                        vimeoUrl: value
                                    })
                                }
                            />
                        )}
                        {videoSource === 'custom' && (
                            <>
                                <ToggleControl
                                    label={__('External URL', 'bem-blocks')}
                                    checked={isExternalCustomUrl}
                                    onChange={value =>
                                        setAttributes({
                                            isExternalCustomUrl: value
                                        })
                                    }
                                />
                                {isExternalCustomUrl && (
                                    <TextControl
                                        label={__('Link', 'bem-blocks')}
                                        value={externalCustomVideoUrl || ''}
                                        onChange={value =>
                                            setAttributes({
                                                externalCustomVideoUrl: value
                                            })
                                        }
                                    />
                                )}

                                {!isExternalCustomUrl && (
                                    <BaseControl label={__('Choose Video', 'bem-blocks')} className="nexa-flex-col-control">
                                        <MediaUpload
                                            onSelect={file => setAttributes({ customVideo: file.url })}
                                            type="file"
                                            value={customVideo || ''}
                                            render={({ open }) => (
                                                <Button
                                                    style={{ marginBottom: '10px' }}
                                                    className="native-action-button"
                                                    variant="primary"
                                                    onClick={open}
                                                >
                                                    {customVideo
                                                        ? __('Change Video File', 'bem-blocks')
                                                        : __('Choose Video File', 'bem-blocks')}
                                                </Button>
                                            )}
                                            allowedTypes={['video']}
                                            accept="video/*"
                                        />
                                    </BaseControl>
                                )}
                            </>
                        )}
                    </PanelBody>
                    <PanelBody title={__('Primary Button', 'bem-blocks')} initialOpen={false}>
                        <TextControl
                            label={__('Text', 'bem-blocks')}
                            value={primaryBtnText}
                            onChange={value => setAttributes({ primaryBtnText: value })}
                            placeholder={__('Enter text...', 'bem-blocks')}
                        />
                        <TextControl
                            label={__('URL', 'bem-blocks')}
                            value={primaryBtnUrl}
                            onChange={value => setAttributes({ primaryBtnUrl: value })}
                            placeholder={__('Enter URL...', 'bem-blocks')}
                        />
                    </PanelBody>
                    <PanelBody title={__('Secondary Button', 'bem-blocks')} initialOpen={false}>
                        <TextControl
                            label={__('Text', 'bem-blocks')}
                            value={secondaryBtnText}
                            onChange={value => setAttributes({ secondaryBtnText: value })}
                            placeholder={__('Enter text...', 'bem-blocks')}
                        />
                        <TextControl
                            label={__('URL', 'bem-blocks')}
                            value={secondaryBtnUrl}
                            onChange={value => setAttributes({ secondaryBtnUrl: value })}
                            placeholder={__('Enter URL...', 'bem-blocks')}
                        />
                    </PanelBody>
                    <PanelColorSettings
                        title={__('Colors', 'bem-blocks')}
                        initialOpen={false}
                        colorSettings={[
                            {
                                value: textColor,
                                onChange: color => setAttributes({ textColor: color }),
                                label: __('Text', 'bem-blocks')
                            },
                            {
                                value: pbtnTextColor,
                                onChange: color => setAttributes({ pbtnTextColor: color }),
                                label: __('Primary Button Text', 'bem-blocks')
                            },
                            {
                                value: pbtnBgColor,
                                onChange: color => setAttributes({ pbtnBgColor: color }),
                                label: __('Primary Button Background', 'bem-blocks')
                            },
                            {
                                value: sbtnTextColor,
                                onChange: color => setAttributes({ sbtnTextColor: color }),
                                label: __('Secondary Button Text', 'bem-blocks')
                            },
                            {
                                value: sbtnBgColor,
                                onChange: color => setAttributes({ sbtnBgColor: color }),
                                label: __('Secondary Button Background', 'bem-blocks')
                            }
                        ]}
                    />
                </InspectorControls>
            )}
            <div {...blockProps}>
                {tickerText && (
                    <div className="bem-ticker-text-seamless">
                        <div className="bem-ticker-content">{tickerText}</div>
                        <button id="bem-expand-collapse">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
                            </svg>
                        </button>
                    </div>
                )}
                <div className="bem-bg-video-wrapper">
                    <EmbedPlayer attributes={attributes} />
                    {posterImage && (
                        <div className="bem-poster-image">
                            <img src={posterImage.url} alt={posterImage.alt} />
                        </div>
                    )}
                </div>
                <div className="bem-content-wrapper">
                    <div className="bem-content">
                        <RichText
                            tagName={titleTag}
                            className="title"
                            value={title}
                            onChange={v => setAttributes({ title: v })}
                            placeholder={__('Enter title...', 'bem-blocks')}
                        />
                        <RichText
                            tagName="p"
                            className="description"
                            value={description}
                            onChange={v => setAttributes({ description: v })}
                            placeholder={__('Enter description...', 'bem-blocks')}
                        />
                        <div className="bem-buttons">
                            {primaryBtnText && (
                                <a className="primary-btn">
                                    <RichText
                                        tagName="span"
                                        value={primaryBtnText}
                                        onChange={v => setAttributes({ primaryBtnText: v })}
                                        placeholder={__('Label...', 'bem-blocks')}
                                    />
                                    <span className="arrow">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            fill="currentColor"
                                            viewBox="0 0 16 16"
                                        >
                                            <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z" />
                                        </svg>
                                    </span>
                                </a>
                            )}
                            {secondaryBtnText && (
                                <a className="secondary-btn">
                                    <RichText
                                        tagName="span"
                                        value={secondaryBtnText}
                                        onChange={v => setAttributes({ secondaryBtnText: v })}
                                        placeholder={__('Label...', 'bem-blocks')}
                                    />
                                    <span className="arrow">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            fill="currentColor"
                                            viewBox="0 0 16 16"
                                        >
                                            <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z" />
                                        </svg>
                                    </span>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    );
};

export default Edit;
