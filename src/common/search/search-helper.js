import { FIELD_TEMPLATE } from './filter-template';

export const ParseQuery = (queryString) => {
  if (!queryString) {
    return undefined;
  }
  // URLSearchParams decodes "+" as a space and doesn't throw on a malformed
  // percent sequence (e.g. a "%" typed in the address bar), unlike decodeURIComponent
  const query = {};
  new URLSearchParams(queryString).forEach((value, key) => {
    query[key] = value;
  });

  return query;
};

export const QueryExtractValue = (query) => {
  const targetQuery = {};
  Object.keys(query).forEach((key) => {
    targetQuery[key] = query[key].split(',');
  });

  return targetQuery;
};
export const QueryDBTranslator = (query) => {
  const extractedValue = QueryExtractValue(query);
  const res = {};
  FIELD_TEMPLATE.forEach((field) => {
    if (extractedValue[field.datafield]) {
      if (field.dbfield) {
        res[field.dbfield] = extractedValue[field.datafield];
      } else {
        res[field.datafield] = extractedValue[field.datafield];
      }
    }
  });
  if (query.text) {
    res['text'] = extractedValue['text'][0];
  }

  return res;
};
