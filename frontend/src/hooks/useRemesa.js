import { useState, useCallback, useEffect } from 'react';
import { remesaApi } from '../api/modules/remesa.api';

export function useRemesa() {
  const [remesas, setRemesas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 0 });

  const fetchRemesas = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await remesaApi.list(params);
      setRemesas(response.data || []);
      setMeta(response.meta || {});
      return response;
    } catch (err) {
      setError(err?.message || 'Error al cargar remesas');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getRemesa = useCallback(async (id) => {
    setLoading(true);
    try {
      const response = await remesaApi.getById(id);
      return response.data;
    } finally {
      setLoading(false);
    }
  }, []);

  const createRemesa = useCallback(async (data) => {
    const response = await remesaApi.create(data);
    return response.data;
  }, []);

  const updateRemesa = useCallback(async (id, data) => {
    const response = await remesaApi.update(id, data);
    return response.data;
  }, []);

  const cambiarEstado = useCallback(async (id, estado) => {
    const response = await remesaApi.cambiarEstado(id, estado);
    return response.data;
  }, []);

  const anularRemesa = useCallback(async (id, motivo) => {
    const response = await remesaApi.anular(id, motivo);
    return response.data;
  }, []);

  useEffect(() => {
    fetchRemesas();
  }, [fetchRemesas]);

  return {
    remesas,
    loading,
    error,
    meta,
    fetchRemesas,
    getRemesa,
    createRemesa,
    updateRemesa,
    cambiarEstado,
    anularRemesa,
  };
}
