/**
 * WordPress Dependencies
 */
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

// block save function
const Save = ({ attributes }) => {
    const { keepAllInitiallyClosed } = attributes;

    // block props with inline styles for CSS variables
    const blockProps = useBlockProps.save();

    return (
        <div {...blockProps} {...(keepAllInitiallyClosed && { 'data-keepclosed': 'true' })}>
            <InnerBlocks.Content />
        </div>
    );
};

export default Save;
