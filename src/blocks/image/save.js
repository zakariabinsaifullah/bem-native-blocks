/**
 * WordPress Dependencies
 */
import { RichText, useBlockProps } from '@wordpress/block-editor';

const DynamicTag = props => {
    const { tagName, children, ...attr } = props;
    const Tag = tagName || 'div';
    return <Tag {...attr}>{children}</Tag>;
};

// block save function
const Save = props => {
    const { attributes } = props;
    const { photo, heading, headingTag, imgAlt, linkUrl, linkTarget, fitPosition, blockStyle } = attributes;

    // block props with inline styles for CSS variables
    const blockProps = useBlockProps.save({
        style: blockStyle
    });

    return (
        <div {...blockProps}>
            {photo?.url ? (
                <DynamicTag
                    tagName={linkUrl ? 'a' : 'div'}
                    {...(linkUrl && {
                        href: linkUrl,
                        target: linkTarget,
                        rel: linkTarget === '_blank' ? 'noopener noreferrer' : ''
                    })}
                    className="bem-blocks-image-link"
                >
                    <img
                        className="bem-blocks-img"
                        src={photo?.url}
                        alt={imgAlt}
                        style={{
                            objectPosition: `${fitPosition.x * 100}% ${fitPosition.y * 100}%`
                        }}
                    />
                    <div className="bem-overlay-content">
                        <RichText.Content tagName={headingTag} className="bem-blocks-heading" value={heading || ''} />
                    </div>
                </DynamicTag>
            ) : null}
        </div>
    );
};

export default Save;
