import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">Not found</p>
                <h1>This page is not part of ARC.</h1>
                <p className="lede">
                    <Link href="/">Back to the start</Link>
                </p>
            </header>
        </div>
    );
}
