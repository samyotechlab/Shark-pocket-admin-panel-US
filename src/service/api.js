import axios from 'axios';
import { toast } from 'react-toastify';

const baseUrl = process.env.REACT_APP_BACKEND_URL;

console.log('baseurl', baseUrl);
export const getByPostApi = async (path, data) => {
  const url = path;

  try {
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        token: localStorage.getItem('token')
      }
    });

    if (response.data.token && response.data.token !== null) {
      localStorage.setItem('token', response?.data?.token);
    }
    return response;
  } catch (error) {
    if (error && error.response) {
      if (error && error.response.data && error.response.status === 401) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};

export const loginPostApi = async (path, data) => {
  const url = path;

  try {
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        'Content-Type': 'application/json',
        token: localStorage.getItem('token')
      }
    });
    console.log('response', response);
    if (response?.data?.status === 0) {
      toast.error(response?.data?.message);
    } else {
      if (response.data.token && response.data.token !== null) {
        localStorage.setItem('token', response?.data?.token);
      }
      if (response && response.status === 200) {
        toast.success(response.data.message);
      }
      return response;
    }
  } catch (error) {
    if (error && error.response) {
      if (error && error.response.data && error.response.status === 401) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};

export const postApi = async (path, data) => {
  const url = path;

  try {
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        token: localStorage.getItem('token')
      }
    });
    console.log('reponse', response);

    if (response) {
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }

    return response;
  } catch (error) {
    if (error && error.response) {
      if (error && error.response.data && error.response.status === 401) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};

export const encryptionPostApi = async (path, data) => {
  const url = path;
  try {
    const response = await axios.post(baseUrl + url, data, {
      headers: {
        token: localStorage.getItem('token')
      }
    });
    console.log('reponse', response);

    if (response && response.status === 200) {
      if (response.data.status == 1) {
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
      }
    }
    return response;
  } catch (error) {
    if (error && error.response) {
      if (error && error.response.data && error.response.status === 401) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};

export const getApi = async (path) => {
  const url = path;
  try {
    let response = await axios.get(baseUrl + url, {
      headers: {
        token: localStorage.getItem('token')
      }
    });
    if (response.data.token && response.data.token !== null) {
      localStorage.setItem('token', response.data.token);
    }
    return response;
  } catch (error) {
    if (error && error.response) {
      if (error && error.response && error.response.status === 400) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};

export const putApi = async (path, data) => {
  const url = path;
  try {
    const response = await axios.put(baseUrl + url, data, {
      headers: {
        token: localStorage.getItem('token')
      }
    });
    toast.success(response?.data?.message);

    return response;
  } catch (error) {
    if (error && error.response) {
      if (error.response.status === 401) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};

export const deleteApi = async (path) => {
  const url = path;
  try {
    const response = await axios.delete(baseUrl + url, {
      headers: {
        token: localStorage.getItem('token')
      }
    });
    if (response.data.token && response.data.token !== null) {
      localStorage.setItem('token', response.data.token);
    }
    if (response && response.status === 200) {
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }

    return response;
  } catch (error) {
    if (error && error.response) {
      if (error.response.status === 401) {
        if (error.response.data.message) {
          toast.error(error.response.data.message);
        }
      }
    }
  }
};
