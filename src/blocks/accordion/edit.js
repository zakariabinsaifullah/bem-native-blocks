/* eslint-disable no-useless-escape */
/**
 * WordPress Dependencies
 */
import { InspectorControls, useBlockProps, InnerBlocks } from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';
import { Fragment } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import './accordion';
import './editor.scss';

// block edit function
const Edit = props => {
    const { attributes, setAttributes } = props;
    const { headingTag, keepAllInitiallyClosed } = attributes;

    const blockProps = useBlockProps();
    return (
        <Fragment>
            <InspectorControls>
                <PanelBody>
                    <ToggleControl
                        label={__('Keep All Initially Closed', 'bem-blocks')}
                        checked={keepAllInitiallyClosed}
                        onChange={value => setAttributes({ keepAllInitiallyClosed: value })}
                    />
                    <SelectControl
                        label={__('Heading Tag', 'bem-blocks')}
                        value={headingTag}
                        options={[
                            { label: 'H1', value: 'h1' },
                            { label: 'H2', value: 'h2' },
                            { label: 'H3', value: 'h3' },
                            { label: 'H4', value: 'h4' },
                            { label: 'H5', value: 'h5' },
                            { label: 'H6', value: 'h6' },
                            { label: 'Div', value: 'div' },
                            { label: 'Span', value: 'span' },
                            { label: 'P', value: 'p' }
                        ]}
                        onChange={newTag => setAttributes({ headingTag: newTag })}
                    />
                </PanelBody>
            </InspectorControls>
            <div {...blockProps}>
                <InnerBlocks allowedBlocks={['bem/accordion-item']} templateLock={false} template={[['bem/accordion-item']]} />
            </div>
        </Fragment>
    );
};

export default Edit;
