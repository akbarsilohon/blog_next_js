'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Prism from 'prismjs';

import 'prismjs/themes/prism-tomorrow.css';

import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-php';

import CopyCodeButton from './CopyCodeButton';

Prism.manual = true;

export default function PostModernContent({
    content,
    imageDimensions = {},
}) {
    const contentRef = useRef(null);

    useEffect(() => {
        if (contentRef.current) {
            Prism.highlightAllUnder(contentRef.current);
        }
    }, [content]);

    return (
        <div ref={contentRef} className="postContent">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    img({ src, alt, title }) {
                        if (typeof src !== 'string' || !src) {
                            return null;
                        }

                        const dimensions = imageDimensions[src] || {
                            width: 1200,
                            height: 800,
                        };

                        return (
                            <Image
                                src={src}
                                alt={alt || ''}
                                title={title || ''}
                                width={dimensions.width}
                                height={dimensions.height}
                                sizes="(max-width: 768px) 100vw, 800px"
                                className="postImage"
                            />
                        );
                    },

                    pre({ children, ...props }) {
                        const codeElement = children?.props;
                        const code = codeElement?.children || '';
                        const language = codeElement?.className
                            ?.replace('language-', '') || 'text';
                    
                        return (
                            <div className="codeBlock">
                                <div className="sigular_codeBlockHeader">
                                    <span className="codeBlockLanguage">
                                        {language}
                                    </span>
                    
                                    <CopyCodeButton code={String(code)} />
                                </div>
                    
                                <pre {...props}>
                                    {children}
                                </pre>
                            </div>
                        );
                    },
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}