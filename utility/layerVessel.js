const layerVessel = {
    background: {
        baseClass:
        "card-background absolute inset-0 w-full h-full object-cover transition-all duration-500 scale-110 ease-in group-hover:scale-100"
    },

    creature: {
        wrapper: "card-creature-wrap absolute inset-0",
        baseClass:
        "card-creature absolute inset-0 w-full h-full object-cover transition-all duration-500"
    },

    extra: {
        baseClass:
        "card-effect absolute bottom-0 w-full h-full object-cover transition-all duration-500"
    },

    effect: {
        baseClass:
        "card-effect absolute inset-0 w-full h-full object-cover transition-all duration-500"
    }
}

export const renderVessel = (layer) => {
    const config = layerVessel[layer.type]
    if (!config) return ""

    const z = layer.z ? `z-[${layer.z}]` : ""
    const blend = layer.blend || ""
    const hover = layer.hover || ""
    const extraClass = layer.class || ""
    const depth = layer.depth || 0.0

    const classes = `${config.baseClass} ${z} ${blend} ${hover} ${extraClass}`

    const imgTag = `<img src="/img/vessel/${layer.src}" class="${classes}" data-depth="${depth}">`

    if (config.wrapper) {
        return `<div class="${config.wrapper}">${imgTag}</div>`
    }

    return imgTag
}