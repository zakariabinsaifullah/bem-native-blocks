
import { registerBlockType } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';
import { RichText, InnerBlocks, useBlockProps } from '@wordpress/block-editor';
import { useEffect } from '@wordpress/element';


// Register Accordion Item Block
registerBlockType('bem/accordion-item', {
    title: 'Accordion Item',
    icon: 'block-default',
    category: 'text',
    description: 'A simple accordion item block.',
    attributes: {
        heading: {
            type: 'string',
        },
        headingTag: {
            type: 'string',
            default: 'h3',
        }
    },
    parent: ['bem/accordion'],
    usesContext: ['headingTag'],
    edit: (props) => {
        const { attributes, setAttributes, context } = props;
        const { heading, headingTag } = attributes;

        useEffect(() => {
            setAttributes({ headingTag: context.headingTag || 'h3' });
        }, [context.headingTag]);

        const blockProps = useBlockProps();

        return (
            <div {...blockProps}>
                <div className='bem-accordion-head'>
                    <RichText
                        tagName={headingTag}
                        className="bem-accordion-title"
                        value={ heading }
                        onChange={ ( content ) => setAttributes( { heading: content } ) }
                        placeholder={ __( 'Accordion Title', 'bem-blocks' ) }
                    />
                    <div className="bem-accordion-icon">
                        <span className="bem-plus">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
                            </svg>
                        </span>
                        <span className="bem-minus">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8"/>
                            </svg>
                        </span>
                    </div>
                </div>
                <div className="bem-accordion-content">
                    <InnerBlocks />
                </div>
            </div>
        );
    },  
    save: (props) => {
        const { attributes } = props;
        const { heading, headingTag } = attributes;

        const blockProps = useBlockProps.save();
        
        return (
           <div {...blockProps}>
                <div className='bem-accordion-head'>
                    <RichText.Content
                        tagName={headingTag}
                        className="bem-accordion-title"
                        value={ heading }
                    />
                    <div className="bem-accordion-icon">
                        <span className="bem-plus">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
                            </svg>
                        </span>
                        <span className="bem-minus">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8"/>
                            </svg>
                        </span>
                    </div>
                </div>
                <div className="bem-accordion-content">
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    },
});