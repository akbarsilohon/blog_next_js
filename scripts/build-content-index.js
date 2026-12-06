const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const contentsDirectory = path.join(process.cwd(), 'contents');
const indexDirectory = path.join(process.cwd(), 'content-index');
const indexPath = path.join(indexDirectory, 'content-index.json');

function getContentFiles(dir = contentsDirectory) {
    if (!fs.existsSync(dir)) {
        return [];
    }

    return fs.readdirSync(dir, { withFileTypes: true })
        .flatMap((entry) => {
            const filePath = path.join(dir, entry.name);

            if (entry.isDirectory()) {
                return getContentFiles(filePath);
            }

            if (entry.isFile() && /\.md$/i.test(entry.name)) {
                return [filePath];
            }

            return [];
        });
}

function getContentMetadata(filePath) {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContent);

    const stats = fs.statSync(filePath);

    const updatedAt = new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
    }).format(stats.mtime).replace(' ', 'T') + '+07:00';

    const fileSlug = path.basename(filePath, '.md');

    const relativePath = path
        .relative(contentsDirectory, filePath)
        .split(path.sep)
        .join('/');

    return {
        ...data,
        slug: data.slug || fileSlug,
        filePath: relativePath,
        updatedAt,
    };
}

function sortByDate(contents) {
    return contents.sort((a, b) => {
        const dateA = new Date(a.date).getTime() || 0;
        const dateB = new Date(b.date).getTime() || 0;

        return dateB - dateA;
    });
}

function buildContentIndex() {
    console.log('Memulai pembuatan content index...');

    const files = getContentFiles();

    const posts = [];
    const pages = [];

    for (const file of files) {
        try {
            const metadata = getContentMetadata(file);

            if (metadata.type === 'post') {
                posts.push(metadata);
            } else if (metadata.type === 'page') {
                pages.push(metadata);
            }
        } catch (error) {
            console.error(`Gagal membaca file: ${file}`);
            throw error;
        }
    }

    const index = {
        posts: sortByDate(posts),
        pages: sortByDate(pages),
    };

    fs.mkdirSync(indexDirectory, { recursive: true });

    const tempPath = `${indexPath}.tmp`;

    fs.writeFileSync(
        tempPath,
        JSON.stringify(index, null, 4),
        'utf8'
    );

    fs.renameSync(tempPath, indexPath);

    console.log('Content index berhasil dibuat!');
    console.log(`Total file Markdown : ${files.length}`);
    console.log(`Total post          : ${posts.length}`);
    console.log(`Total page          : ${pages.length}`);
}

buildContentIndex();