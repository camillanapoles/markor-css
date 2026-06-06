(() => {
    const components = window.__PRISM_COMPONENTS__ || {};

    // components.json 风格：{ require, modify, optional }
    const langDependencies = {
        "css": {
            "modify": "markup"
        },
        "javascript": {
            "require": "clike",
            "modify": "markup",
            "optional": "regex"
        },
        "actionscript": {
            "require": "javascript",
            "modify": "markup"
        },
        "apex": {
            "require": ["clike", "sql"]
        },
        "arduino": {
            "require": "cpp"
        },
        "aspnet": {
            "require": ["markup", "csharp"]
        },
        "birb": {
            "require": "clike"
        },
        "bison": {
            "require": "c"
        },
        "c": {
            "require": "clike"
        },
        "csharp": {
            "require": "clike"
        },
        "cpp": {
            "require": "c"
        },
        "cfscript": {
            "require": "clike"
        },
        "chaiscript": {
            "require": ["clike", "cpp"]
        },
        "cilkc": {
            "require": "c"
        },
        "cilkcpp": {
            "require": "cpp"
        },
        "coffeescript": {
            "require": "javascript"
        },
        "crystal": {
            "require": "ruby"
        },
        "css-extras": {
            "require": "css",
            "modify": "css"
        },
        "d": {
            "require": "clike"
        },
        "dart": {
            "require": "clike"
        },
        "django": {
            "require": "markup-templating"
        },
        "ejs": {
            "require": ["javascript", "markup-templating"]
        },
        "etlua": {
            "require": ["lua", "markup-templating"]
        },
        "erb": {
            "require": ["ruby", "markup-templating"]
        },
        "fsharp": {
            "require": "clike"
        },
        "firestore-security-rules": {
            "require": "clike"
        },
        "flow": {
            "require": "javascript"
        },
        "ftl": {
            "require": "markup-templating"
        },
        "gml": {
            "require": "clike"
        },
        "glsl": {
            "require": "c"
        },
        "go": {
            "require": "clike"
        },
        "gradle": {
            "require": "clike"
        },
        "groovy": {
            "require": "clike"
        },
        "haml": {
            "require": "ruby"
        },
        "handlebars": {
            "require": "markup-templating"
        },
        "haxe": {
            "require": "clike"
        },
        "hlsl": {
            "require": "c"
        },
        "idris": {
            "require": "haskell"
        },
        "java": {
            "require": "clike"
        },
        "javadoc": {
            "require": ["markup", "java", "javadoclike"],
            "modify": "java"
        },
        "javadoclike": {
            "modify": ["java", "javascript", "php"]
        },
        "jolie": {
            "require": "clike"
        },
        "jsdoc": {
            "require": ["javascript", "javadoclike", "typescript"],
            "modify": "javascript"
        },
        "js-extras": {
            "require": "javascript",
            "modify": "javascript"
        },
        "json5": {
            "require": "json"
        },
        "jsonp": {
            "require": "json"
        },
        "js-templates": {
            "require": "javascript",
            "modify": "javascript"
        },
        "kotlin": {
            "require": "clike"
        },
        "latte": {
            "require": ["clike", "markup-templating", "php"]
        },
        "less": {
            "require": "css"
        },
        "lilypond": {
            "require": "scheme"
        },
        "liquid": {
            "require": "markup-templating"
        },
        "markdown": {
            "require": "markup"
        },
        "markup-templating": {
            "require": "markup"
        },
        "mongodb": {
            "require": "javascript"
        },
        "n4js": {
            "require": "javascript"
        },
        "objectivec": {
            "require": "c"
        },
        "opencl": {
            "require": "c",
            "modify": ["c", "cpp"]
        },
        "parser": {
            "require": "markup"
        },
        "php": {
            "require": "markup-templating"
        },
        "phpdoc": {
            "require": ["php", "javadoclike"],
            "modify": "php"
        },
        "php-extras": {
            "require": "php",
            "modify": "php"
        },
        "plsql": {
            "require": "sql"
        },
        "processing": {
            "require": "clike"
        },
        "protobuf": {
            "require": "clike"
        },
        "pug": {
            "require": ["markup", "javascript"]
        },
        "purebasic": {
            "require": "clike"
        },
        "purescript": {
            "require": "haskell"
        },
        "qsharp": {
            "require": "clike"
        },
        "qml": {
            "require": "javascript"
        },
        "qore": {
            "require": "clike"
        },
        "racket": {
            "require": "scheme"
        },
        "cshtml": {
            "require": ["markup", "csharp"]
        },
        "jsx": {
            "require": ["markup", "javascript"]
        },
        "tsx": {
            "require": ["jsx", "typescript"]
        },
        "reason": {
            "require": "clike"
        },
        "ruby": {
            "require": "clike"
        },
        "sass": {
            "require": "css"
        },
        "scss": {
            "require": "css"
        },
        "scala": {
            "require": "java"
        },
        "shell-session": {
            "require": "bash"
        },
        "smarty": {
            "require": "markup-templating"
        },
        "solidity": {
            "require": "clike"
        },
        "soy": {
            "require": "markup-templating"
        },
        "sparql": {
            "require": "turtle"
        },
        "sqf": {
            "require": "clike"
        },
        "squirrel": {
            "require": "clike"
        },
        "stata": {
            "require": ["mata", "java", "python"]
        },
        "t4-cs": {
            "require": ["t4-templating", "csharp"]
        },
        "t4-vb": {
            "require": ["t4-templating", "vbnet"]
        },
        "tap": {
            "require": "yaml"
        },
        "tt2": {
            "require": ["clike", "markup-templating"]
        },
        "textile": {
            "require": "markup"
        },
        "twig": {
            "require": "markup-templating"
        },
        "typescript": {
            "require": "javascript"
        },
        "v": {
            "require": "clike"
        },
        "vala": {
            "require": "clike"
        },
        "vbnet": {
            "require": "basic"
        },
        "velocity": {
            "require": "markup"
        },
        "wiki": {
            "require": "markup"
        },
        "xeora": {
            "require": "markup"
        },
        "xml-doc": {
            "require": "markup",
            "modify": ["csharp", "fsharp", "vbnet"]
        },
        "xquery": {
            "require": "markup"
        }
    };

    const langAliases = {
        "html": "markup",
        "xml": "markup",
        "svg": "markup",
        "mathml": "markup",
        "ssml": "markup",
        "atom": "markup",
        "rss": "markup",
        "js": "javascript",
        "cs": "csharp",
        "ts": "typescript",
        "py": "python",
        "rb": "ruby",
        "yml": "yaml",
        "sh": "bash",
        "shell": "bash",
        "ino": "arduino",
        "coffee": "coffeescript",
        "kt": "kotlin",
        "kts": "kotlin",
        "md": "markdown",
        "objc": "objectivec",
        "razor": "cshtml",
        "rkt": "racket",
        "purs": "purescript",
        "sol": "solidity",
        "trig": "turtle",
        "vb": "visual-basic",
        "vba": "visual-basic"
    };

    const loaded = new Set();

    const normalizeLang = (lang) => {
        if (!lang) return '';
        const s = String(lang).toLowerCase().replace(/^language-/, '');
        return langAliases[s] || s;
    };

    const extractLanguagesFromPage = () => {
        const set = new Set();
        const nodes = document.querySelectorAll('code[class*="language-"], pre[class*="language-"]');

        nodes.forEach((el) => {
            const classes = (el.className || '').split(/\s+/);
            classes.forEach((cls) => {
                const m = /^language-(.+)$/i.exec(cls);
                if (!m || !m[1]) return;
                const lang = normalizeLang(m[1]);
                if (!lang || lang === 'none') return;
                set.add(lang);
            });
        });

        return Array.from(set);
    };

    const getRequireDeps = (lang) => {
        const conf = langDependencies[lang];
        if (!conf || !conf.require) return [];
        const arr = Array.isArray(conf.require) ? conf.require : [conf.require];
        return arr.map(normalizeLang).filter(Boolean);
    };

    const buildModifyReverseMap = () => {
        const rev = Object.create(null);
        Object.keys(langDependencies).forEach((modifier) => {
            const conf = langDependencies[modifier];
            if (!conf || !conf.modify) return;
            const targets = Array.isArray(conf.modify) ? conf.modify : [conf.modify];
            targets.map(normalizeLang).forEach((base) => {
                if (!base) return;
                if (!rev[base]) rev[base] = [];
                rev[base].push(normalizeLang(modifier));
            });
        });
        return rev;
    };

    const collectRequiredLangs = (entryLangs) => {
        const all = new Set();
        const dfs = (lang) => {
            lang = normalizeLang(lang);
            if (!lang || lang === 'none' || all.has(lang)) return;
            all.add(lang);
            getRequireDeps(lang).forEach(dfs);
        };
        entryLangs.forEach(dfs);
        return all;
    };

    const topoSortByRequire = (langSet) => {
        const result = [];
        const visited = new Set();
        const visiting = new Set();

        const dfs = (lang) => {
            if (visited.has(lang)) return;
            if (visiting.has(lang)) return; // 防止异常环
            visiting.add(lang);

            getRequireDeps(lang).forEach((dep) => {
                if (langSet.has(dep)) dfs(dep);
            });

            visiting.delete(lang);
            visited.add(lang);
            result.push(lang);
        };

        langSet.forEach((lang) => dfs(lang));
        return result;
    };

    const modifyReverse = buildModifyReverseMap();

    const loadLang = (lang, stack = new Set()) => {
        lang = normalizeLang(lang);
        if (!lang || lang === 'none') return;
        if (loaded.has(lang) || (Prism.languages && Prism.languages[lang])) {
            loaded.add(lang);
            return;
        }
        if (stack.has(lang)) return; // 防循环
        stack.add(lang);

        // 1) 先加载 require
        getRequireDeps(lang).forEach((dep) => loadLang(dep, stack));

        // 2) 再加载自己
        if (!(loaded.has(lang) || (Prism.languages && Prism.languages[lang]))) {
            const code = components[lang];
            if (code) {
                try {
                    (0, eval)(code);
                    loaded.add(lang);
                } catch (e) {
                    console.error('[Prism inline loader] eval failed:', lang, e);
                }
            }
        }

        // 3) base 加载后，立刻加载 modify 它的语言
        const modifiers = modifyReverse[lang] || [];
        modifiers.forEach((m) => loadLang(m, stack));

        stack.delete(lang);
    };

    const entry = extractLanguagesFromPage();
    entry.push('js', 'css');
    const entryLangs = Array.from(new Set(entry.map(normalizeLang).filter(Boolean)));

    entryLangs.forEach((lang) => loadLang(lang));
    // 入口语言 = 页面出现的 + 手动补充
})();