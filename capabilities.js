/* Specifications are scoped to a numbered part, a configuration and, where verified, a physical component. */
const CapabilityAtlas = (() => {
  function rows(m, p, cfg) {
    const all = capabilityParts[p]?.models[m] || [];
    if (!cfg) return all;
    const views=editionCapabilityViews[m]?.[p];
    return all.filter(row=>row.editions?.includes(cfg)).map(row=>{
      const view=views?.[row.config]?.[cfg];
      return view ? {...row,...view} : row;
    });
  }

  function factRows(m, n, cfg) {
    if (!n || (n.display && n.display !== 'row')) return [];
    const fields = capabilityParts[n.p]?.fields || [];
    const results = rows(m, n.p, cfg).filter(row => row.node === n.id)
      .map(row => ({...row, fields}));
    const child = capabilityChildren[m]?.[n.id];
    if (child && (!cfg || child.editions?.includes(cfg))) {
      results.push({config:n.title, fields:[child.label], values:[child.byEdition?.[cfg] ?? child.value], notes:child.notes, sources:child.sources});
    }
    return results;
  }

  function fieldList(fields, values, limit) {
    const pairs = fields.slice(0,limit).map((field,i) => {
      return '<span class="cap-pair"><span class="cap-key">' + esc(field) + '</span> <b>' + esc(values[i]) + '</b></span>';
    });
    return pairs.join('<span aria-hidden="true"> · </span>');
  }

  function short(m, n, cfg) {
    const list = factRows(m, n, cfg);
    if (!list.length) return '';
    return '<span class="cap-short">' + list.map(row =>
      '<span>' + (list.length > 1 ? esc(row.config) + ' · ' : '') + fieldList(row.fields,row.values,2) + '</span>'
    ).join('') + '</span>';
  }

  function sheet(row, fields, key) {
    const facts = fields.map((field,i) =>
      '<div><dt>' + esc(field) + '</dt><dd>' + esc(row.values[i]) + '</dd></div>'
    ).join('');
    const note = txt => '<p>' + esc(txt) + '</p>';
    const more = row.notes.length > 1 ? '<details class="cap-more" data-cap-open="'+esc(key)+'"><summary>其余工况与说明</summary>' +
      row.notes.slice(1).map(note).join('') + '</details>' : '';
    return '<section class="cap-sheet"><h4>' + esc(row.config) + '</h4><dl>' + facts + '</dl>' +
      note(row.notes[0]) + more + '<div class="refs cap-refs"><strong>规格出处</strong>' + sourceLinks(row.sources) + '</div></section>';
  }

  function contextBlock(m,p,prefix='') {
    const ref=capabilityContext[m]?.[p];
    if(!ref)return '';
    return '<section class="cap-reference"><h4>'+esc(prefix+ref.title)+'</h4>'+
      ref.notes.map(note=>'<p>'+esc(note)+'</p>').join('')+
      '<div class="refs">'+sourceLinks(ref.sources)+'</div></section>';
  }

  function part(m,p,cfg) {
    const list = rows(m,p,cfg);
    const supplement = G1ResearchSpecs.details(m,'p'+p,cfg);
    if (!list.length && !supplement) return '<p class="cap-gap">此配置的性能仍待核实。</p>';
    const fields = capabilityParts[p].fields;
    return '<details class="cap-disclosure" data-cap-open="specs"><summary>查看能力与依据</summary>' +
      (list.length ? list.map((row,i) => sheet(row,fields,'part-'+i)).join('') : '<p class="cap-gap">此配置缺少独立测量值，相关资料见下。</p>') + supplement + (!cfg?contextBlock(m,p):'') + '</details>';
  }

  function overview(m,p,cfg) {
    const list = rows(m,p,cfg);
    if (!list.length) return '';
    // Unattributed or system-level measurements belong to the part, not to a supplier.
    const nodes = DepthAtlas.tree(m);
    const loose = list.filter(row => !row.node || nodes.get(row.node)?.display);
    if (!loose.length) return '';
    return '<div class="cap-overview">' + loose.map(row =>
      '<p><strong>' + esc(row.config) + '</strong> · ' +
      fieldList(capabilityParts[p].fields,row.values,row.values.length) + '</p>').join('') + '</div>';
  }

  function detail(m,n,cfg) {
    const list = factRows(m,n,cfg);
    const supplement = G1ResearchSpecs.details(m,n.id,cfg);
    if (!list.length && !supplement) return '';
    return '<section class="cap-detail"><h3>该型号的能力</h3>' +
      list.map((row,i) => sheet(row,row.fields,'object-'+i)).join('') + supplement + (!cfg && m==='x2' && ['c03-bgx6gk','c04-1nvy1mg'].includes(n.id)?contextBlock(m,n.p):'') + '</section>';
  }

  function comparison(m,p,cfg,nodeId) {
    const part = capabilityParts[p];
    if (!part) return '';
    const robots = [m,...Object.keys(model).filter(k => k !== m && model[k].family === model[m].family)];
    const header = '<thead><tr><th scope="col">机型及配置</th>' +
      part.fields.map(s => '<th scope="col">' + esc(s) + '</th>').join('') + '</tr></thead>';
    const conditions = [];
    const groups = robots.map(k => {
      const all = rows(k,p,k === m ? cfg : null);
      const list = k === m && nodeId ? all.filter(row => row.node === nodeId) : all;
      for (const row of list) {
        conditions.push('<section><h4>' + esc(model[k].name) + ' · ' + esc(row.config) + '</h4>' +
          row.notes.map(note => '<p>' + esc(note) + '</p>').join('') +
          '<div class="refs">' + sourceLinks(row.sources) + '</div></section>');
      }
      if ((!cfg || k!==m) && !nodeId) {
        const ref=contextBlock(k,p,model[k].name+' · ');
        if(ref)conditions.push(ref);
      }
      const name = k === m ? '<strong>' + esc(model[k].name) + '</strong>' :
        '<button type="button" class="peer cap-peer" data-model="' + esc(k) + '">' + esc(model[k].name) + ' ↗</button>';
      if (!list.length) return '<tbody><tr><th scope="row">' + name +
        '</th><td colspan="' + part.fields.length + '">此配置的性能仍待核实。</td></tr></tbody>';
      return '<tbody>' + list.map((row,i) => '<tr><th scope="row">' +
        (i === 0 ? name : '') + '<span class="cap-config">' + esc(row.config) + '</span></th>' +
        row.values.map((value,j) => '<td><span class="cap-mobile-label">' + esc(part.fields[j]) +
          '</span><span>' + esc(value) + '</span></td>').join('') + '</tr>').join('') + '</tbody>';
    });
    const evidence = robots.map(k => '<p><strong>' + esc(model[k].name) + '</strong> · ' +
      esc(k===m&&cfg?editionSummary(variantFor(db.records[k][p],cfg)):db.records[k][p].summary) + '</p>').join('');
    return '<table class="cap-table">' + header + groups.join('') + '</table>' + G1ResearchSpecs.comparison(m,p,cfg) +
      '<details class="cap-fit" data-cap-open="compare"><summary>查看条件及出处</summary>' + conditions.join('') + '</details>' +
      '<details class="cap-fit" data-cap-open="fit"><summary>机型与部件证据</summary>' + evidence + '</details>';
  }

  function peerHint(m,n) {
    // A peer lens, sensor or chip may have a different parent. Only show a matched object's own metrics.
    const list = factRows(m,n);
    if (!list.length) return '';
    return '<span class="cap-peer-hint">' + list.map(row => esc(row.config) + ' · ' +
      fieldList(row.fields,row.values,2)).join('<br>') + '</span>';
  }

  const sourceIds = [...new Set([
    ...Object.values(capabilityParts).flatMap(p => Object.values(p.models).flat().flatMap(r => r.sources)),
    ...G1ResearchSpecs.sourceIds,
    ...Object.values(capabilityChildren).flatMap(children => Object.values(children).flatMap(r => r.sources))
  ])];
  return {part,overview,detail,short,comparison,peerHint,sourceIds};
})();
