import { baseApi } from '../../app/baseApi';
import type { CustomerCountResponse, MetricRange, MetricsSummary, MetricsTrends } from '../../types';

export const metricsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSummary: builder.query<MetricsSummary, MetricRange>({
      query: (range) => `/metrics/summary?range=${range}`,
      providesTags: ['Metrics'],
    }),
    getTrends: builder.query<MetricsTrends, MetricRange>({
      query: (range) => `/metrics/trends?range=${range}`,
      providesTags: ['Metrics'],
    }),
    updateCustomerCount: builder.mutation<CustomerCountResponse, { delta: 1 | -1 }>({
      query: (body) => ({ url: '/metrics/customers', method: 'PATCH', body }),
      invalidatesTags: ['Metrics'],
    }),
  }),
});

export const { useGetSummaryQuery, useGetTrendsQuery, useUpdateCustomerCountMutation } = metricsApi;
