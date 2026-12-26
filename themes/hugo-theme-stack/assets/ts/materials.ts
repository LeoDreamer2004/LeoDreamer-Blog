/**
 * Links the related materials to the corresponding material.
 * @author LeoDreamer
 */
function linkRelatedMaterials() {
    const materials: HTMLAnchorElement[] = [];
    let materialNum: number = 1;

    while (true) {
        const material = document.getElementById(`related-material-${materialNum}`);
        if (!material) {
            break;
        }
        materials.push(material as HTMLAnchorElement);
        materialNum++;
    }
    materialNum--;

    for (let i = 1; i <= materialNum; i++) {
        const material = materials[i - 1];
        const alias = material.getAttribute('name');
        const cites = document.getElementsByClassName(`cite-${alias}`);
        for (let j = 0; j < cites.length; j++) {
            const cite = cites[j] as HTMLAnchorElement;
            if (material && cite) {
                cite.href = material.href;
                // add the index
                const citeIndex = cite.querySelector('.material-index');
                if (citeIndex) {
                    citeIndex.innerHTML = i.toString();
                }
                // find the span under the cite
                const citeName = cite.querySelector('.material-name');
                if (citeName) {
                    citeName.innerHTML = material.innerHTML;
                }
            }
        }
    }
}

/**
 * Links the references in the article content.
 * @author LeoDreamer
 */
function linkReferences() {
    const references: HTMLAnchorElement[] = [];
    let referenceNum: number = 1;

    while (true) {
        const reference = document.getElementById(`reference-${referenceNum}`);
        if (!reference) {
            break;
        }
        references.push(reference as HTMLAnchorElement);
        referenceNum++;
    }
    referenceNum--;
    console.log(`Found ${referenceNum} references.`);

    for (let i = 1; i <= referenceNum; i++) {
        const reference = references[i - 1];
        const alias = reference.getAttribute('name');
        const author = reference.dataset.author;
        const cites = document.getElementsByClassName(`ref-${alias}`);
        for (let j = 0; j < cites.length; j++) {
            const cite = cites[j] as HTMLAnchorElement;
            if (reference && cite && author) {
                cite.textContent = `(${author})`;
                // let the cite href point to the reference
                cite.href = `#reference-${i}`;
            }
        }
    }
}

export { linkRelatedMaterials, linkReferences };