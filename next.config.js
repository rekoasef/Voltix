/** @type {import('next').NextConfig} */
const nextConfig = {
    // Esto arregla el error de "Can't resolve encoding" del SDK de Mercado Pago
    webpack: (config) => {
        config.externals.push({
            'utf-8-validate': 'commonjs utf-8-validate',
            'bufferutil': 'commonjs bufferutil',
        })
        return config
    },
};

module.exports = nextConfig;